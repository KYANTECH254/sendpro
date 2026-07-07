import { EmailService } from "./services/email.service.js"
import { MessageQueueService } from "./services/message-queue.service.js"
import { MessageWorkerService } from "./services/message-worker.service.js"
import { SmsService } from "./services/sms.service.js"

const worker = new MessageWorkerService(
  new MessageQueueService(),
  new SmsService(),
  new EmailService(),
)

worker.start()
console.log("SendPro queue worker started")

process.on("SIGINT", () => {
  worker.stop()
  process.exit(0)
})
