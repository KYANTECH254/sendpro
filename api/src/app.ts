import cors from "cors"
import express from "express"
import { requireApiKey } from "./middleware/auth.js"
import { errorHandler } from "./middleware/error-handler.js"
import { contactsRouter } from "./routes/contacts.routes.js"
import { healthRouter } from "./routes/health.routes.js"
import { messagesRouter } from "./routes/messages.routes.js"
import { webhooksRouter } from "./routes/webhooks.routes.js"
import { EmailService } from "./services/email.service.js"
import { MessageQueueService } from "./services/message-queue.service.js"
import { MessageWorkerService } from "./services/message-worker.service.js"
import { SmsService } from "./services/sms.service.js"

export function createApp() {
  const app = express()
  const queue = new MessageQueueService()
  const sms = new SmsService()
  const email = new EmailService()
  const worker = new MessageWorkerService(queue, sms, email)

  app.use(cors())
  app.use(express.json({ limit: "1mb" }))
  app.use(healthRouter())
  app.use("/api/v1", requireApiKey, messagesRouter(queue))
  app.use("/api/v1", requireApiKey, contactsRouter())
  app.use("/api/v1", requireApiKey, webhooksRouter())
  app.use(errorHandler)

  return { app, worker }
}
