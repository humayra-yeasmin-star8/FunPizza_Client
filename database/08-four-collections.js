// Moves the data to the four-collection design: users, menuItems, orders and
// transactions. Paste all of it into the MongoDB shell in Compass, or run it
// with mongosh. Running it twice does no harm.

const pizzahub = db.getSiblingDB("pizzahub")

// 1. Accounts live in "users".
const names = pizzahub.getCollectionNames()
if (names.includes("user") && !names.includes("users")) {
  pizzahub.user.renameCollection("users")
}

// 2. Vendors without a plan start on Free.
pizzahub.users.updateMany(
  { role: "vendor", subscriptionPlan: { $exists: false } },
  { $set: { subscriptionPlan: "free", subscriptionExpiresAt: null } }
)

// 3. Menu items: itemName, an images list, one status and the new categories.
pizzahub.menuItems.updateMany({ itemName: { $exists: false } }, [
  {
    $set: {
      itemName: "$name",
      images: { $cond: [{ $gt: ["$image", ""] }, ["$image"], []] },
      status: {
        $cond: [
          {
            $and: [
              { $eq: ["$status", "approved"] },
              { $ne: ["$isActive", true] },
            ],
          },
          "inactive",
          "$status",
        ],
      },
      category: {
        $switch: {
          branches: [
            { case: { $eq: ["$category", "drinks"] }, then: "beverages" },
            { case: { $ne: ["$category", "pizzas"] }, then: "$category" },
            {
              case: { $in: ["$name", ["Margherita Classic", "Pepperoni Feast"]] },
              then: "classic",
            },
            {
              case: { $in: ["$name", ["BBQ Chicken", "Spicy Diavola"]] },
              then: "meat-lovers",
            },
            { case: { $eq: ["$name", "Four Cheese"] }, then: "specialty" },
            { case: { $eq: ["$veg", true] }, then: "vegetarian" },
          ],
          default: "classic",
        },
      },
    },
  },
  { $unset: ["name", "image", "isActive"] },
])

// 4. Orders point to their item with itemId. The server makes the new index.
pizzahub.orders.updateMany(
  { menuItemId: { $exists: true } },
  { $rename: { menuItemId: "itemId" } }
)
if (
  pizzahub.orders
    .getIndexes()
    .some((index) => index.name === "one_active_order" && index.key.menuItemId)
) {
  pizzahub.orders.dropIndex("one_active_order")
}

// 5. Stripe details move from "subscriptions" to the vendor. The old
// collection is only deleted once every record has been copied.
if (names.includes("subscriptions")) {
  const records = pizzahub.subscriptions.find().toArray()
  records.forEach((record) => {
    const paid = ["active", "trialing"].includes(record.status)
    pizzahub.users.updateOne(
      { _id: record._id, stripeCustomerId: { $exists: false } },
      {
        $set: {
          stripeCustomerId: record.stripeCustomerId,
          subscriptionPlan: paid ? "premium" : "free",
          subscriptionExpiresAt: record.currentPeriodEnd ?? null,
          ...(record.status && {
            stripeSubscriptionId: record.stripeSubscriptionId,
            subscriptionStatus: record.status,
            subscriptionCancels: record.cancelsAtPeriodEnd ?? false,
          }),
        },
      }
    )
  })
  const copied = records.every((record) =>
    pizzahub.users.findOne({
      _id: record._id,
      stripeCustomerId: record.stripeCustomerId,
    })
  )
  if (copied) pizzahub.subscriptions.drop()
  else print("Kept subscriptions: a record has no matching user.")
}

// What it should look like now.
print({
  collections: pizzahub.getCollectionNames().sort(),
  menuItemsReady: pizzahub.menuItems.countDocuments({
    itemName: { $exists: true },
  }),
  menuItemsLeft: pizzahub.menuItems.countDocuments({
    itemName: { $exists: false },
  }),
})
