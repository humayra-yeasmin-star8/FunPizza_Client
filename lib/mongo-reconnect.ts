import { setTimeout as sleep } from "node:timers/promises"
import type { MongoClient } from "mongodb"

const RETRY_MS = 2000

/**
 * Keeps trying to connect after a failed attempt. Without this, one failed
 * first connection (such as Wi-Fi dropping for a moment) makes every later
 * query fail with "Topology is closed" until the app is restarted.
 */
export function reconnectOnFailure(client: MongoClient) {
  let retrying = false

  client.on("topologyClosed", async () => {
    if (retrying) return
    retrying = true
    while (retrying) {
      // `ref: false` lets the process exit while this is waiting.
      await sleep(RETRY_MS, undefined, { ref: false })
      try {
        await client.connect()
        retrying = false
      } catch {
        // Still unreachable, so try again.
      }
    }
  })
}
