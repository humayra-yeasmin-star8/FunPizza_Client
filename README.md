# PizzaHub

PizzaHub is a pizza ordering platform. Customers browse menus from local pizza
shops and place orders, vendors sell their food and answer orders, and admins
review menu items, users and payments.

- **Live site:** _add your link after deploying_
- **Client repository:** https://github.com/humayra-yeasmin-star8/FunPizza_Client
- **Server repository:** https://github.com/humayra-yeasmin-star8/FunPizza_Server

## Features

**Everyone**

- Search the menu by name or ingredient, filter by category, location and
  price, and sort by price
- Sign up and sign in with email and password, or with Google
- Light and dark mode, and a layout for phones, tablets and computers

**Customers**

- Item details with a photo gallery, ingredients and the vendor
- Place an order, follow it on a timeline, and cancel it while it's pending
- Dashboard with totals and charts

**Vendors**

- Add, edit, delete and switch menu items on or off, with up to 5 photos
- Accept or reject customers' orders
- Upgrade to Premium ($4.99 a month, paid with Stripe) for unlimited active
  items and a featured place on the menu

**Admins**

- Approve, reject, switch off or delete menu items
- See, block and unblock users
- See payments, which nobody can edit

## Built with

| Package                                          | Used for                     |
| ------------------------------------------------ | ---------------------------- |
| `next`, `react`, `typescript`                    | The site                     |
| `tailwindcss`, `shadcn`, `@base-ui/react`        | Styling and components       |
| `better-auth`, `@better-auth/mongo-adapter`      | Accounts, sessions and JWTs  |
| `mongodb`                                        | Storing accounts             |
| `motion`                                         | Animations on the home page  |
| `next-themes`                                    | Light and dark mode          |
| `sonner`                                         | Toast messages               |
| `lucide-react`                                   | Icons                        |

The API uses Express, MongoDB and Stripe. See the server repository.

## Run it locally

You need Node.js 22 or newer, a MongoDB database, and the server running.

1. Clone this repository and install the packages:

   ```bash
   git clone https://github.com/humayra-yeasmin-star8/FunPizza_Client.git
   cd FunPizza_Client
   npm install
   ```

2. Create a file named `.env` with the variables below.
3. Start the server from its own repository.
4. Run `npm run dev` and open http://localhost:3000.

## Environment variables

| Name                   | Purpose                                                      |
| ---------------------- | ------------------------------------------------------------ |
| `BETTER_AUTH_SECRET`   | A long random text that protects sessions                    |
| `BETTER_AUTH_URL`      | This site's address, such as `http://localhost:3000`         |
| `BETTER_AUTH_DB_URL`   | MongoDB connection string, the same as the server's          |
| `GOOGLE_CLIENT_ID`     | Google sign-in                                               |
| `GOOGLE_CLIENT_SECRET` | Google sign-in                                               |
| `NEXT_PUBLIC_API_URL`  | The server's address, such as `http://localhost:5000`        |

In Google Cloud, the redirect address is
`<BETTER_AUTH_URL>/api/auth/callback/google`.

## How the challenges work

### Search, filters and sorting

The menu page keeps every choice in its address, so a search can be shared or
reloaded:

```
/menu?category=classic&location=Gulshan&search=basil&minPrice=10&maxPrice=20&sort=price-asc
```

The page sends the same values to `GET /api/menu`. The server checks each one,
ignores anything invalid, and builds a single MongoDB query from the rest. Text
is escaped before searching, so symbols can't change the query.

### JWT and middleware

1. Better Auth signs a user in and keeps the session in an `httpOnly` cookie.
2. Its JWT plugin gives the site a short-lived token, which is sent to the API
   as `Authorization: Bearer <token>`.
3. On the server, `verifyToken` checks the token and loads the user from
   MongoDB, then `requireRole` checks the role stored there.
4. The route checks that the item or order belongs to that user.

No valid token returns 401. The wrong role, someone else's data or a blocked
account returns 403. On this side, `proxy.ts` and the dashboard layouts send
people to the right page, but the server never relies on that.

### Extra features

- **Dark and light mode**, remembered between visits
- **Order status timeline** on each order's page

## Database

There are four collections: `users`, `menuItems`, `orders` and `transactions`.
Better Auth also keeps its own sign-in data. The `database` folder has sample
data, and `08-four-collections.js` moves an older database to this design.
