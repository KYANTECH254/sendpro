import { MessageChannel } from "@prisma/client"
import { env } from "../config/env.js"
import { EmailService } from "./email.service.js"
import { MessageQueueService } from "./message-queue.service.js"
import { SmsService } from "./sms.service.js"
import type { EmailPayload, SmsPayload } from "../types/send.js"

export class MessageWorkerService {
  private timer: NodeJS.Timeout | undefined
  private running = false

  constructor(
    private readonly queue: MessageQueueService,
    private readonly sms: SmsService,
    private readonly email: EmailService,
  ) {}

  start() {
    if (this.timer) {
      return
    }

    this.timer = setInterval(() => {
      void this.processOnce()
    }, env.QUEUE_POLL_INTERVAL_MS)

    void this.processOnce()
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = undefined
    }
  }

  async processOnce() {
    if (this.running) {
      return
    }

    this.running = true
    try {
      const job = await this.queue.nextPendingJob()
      if (!job) {
        return
      }

      try {
        const payload = JSON.parse(job.message.metadataJson ?? "{}") as SmsPayload | EmailPayload
        const result =
          job.message.channel === MessageChannel.SMS
            ? await this.sms.send(payload as SmsPayload)
            : await this.email.send(payload as EmailPayload)

        await this.queue.markCompleted(job.id, result)
      } catch (error) {
        await this.queue.markFailed(job.id, normalizeError(error))
      }
    } catch (error) {
      console.error("Queue worker failed:", normalizeError(error).message)
    } finally {
      this.running = false
    }
  }
}

function normalizeError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error))
}
