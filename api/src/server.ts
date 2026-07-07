import { env } from "./config/env.js"
import { createApp } from "./app.js"

const { app, worker } = createApp()

const server = app.listen(env.PORT, () => {
  worker.start()
  console.log(`SendPro API listening on http://localhost:${env.PORT}`)
})

process.on("SIGINT", shutdown)
process.on("SIGTERM", shutdown)

function shutdown() {
  worker.stop()
  server.close(() => process.exit(0))
}
