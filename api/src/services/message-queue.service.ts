import { MessageChannel, MessageStatus, QueueStatus } from "@prisma/client"
import { prisma } from "../lib/prisma.js"
import { env } from "../config/env.js"
import type { EmailPayload, SmsPayload } from "../types/send.js"

export class MessageQueueService {
  async enqueueSms(payload: SmsPayload) {
    return prisma.$transaction(async (tx) => {
      const message = await tx.message.create({
        data: {
          channel: MessageChannel.SMS,
          recipient: payload.to,
          sender: payload.senderId ?? env.ADVANTA_SENDER_ID,
          body: payload.message,
          provider: "advanta",
          status: MessageStatus.QUEUED,
          metadataJson: JSON.stringify(payload),
        },
      })

      await tx.queueJob.create({
        data: {
          messageId: message.id,
          maxAttempts: env.QUEUE_MAX_ATTEMPTS,
        },
      })

      return message
    })
  }

  async enqueueEmail(payload: EmailPayload) {
    return prisma.$transaction(async (tx) => {
      const message = await tx.message.create({
        data: {
          channel: MessageChannel.EMAIL,
          recipient: payload.to,
          sender: payload.from ?? env.SES_DEFAULT_FROM_EMAIL,
          subject: payload.subject,
          body: payload.html ?? payload.text ?? "",
          provider: "amazon-ses",
          status: MessageStatus.QUEUED,
          metadataJson: JSON.stringify(payload),
        },
      })

      await tx.queueJob.create({
        data: {
          messageId: message.id,
          maxAttempts: env.QUEUE_MAX_ATTEMPTS,
        },
      })

      return message
    })
  }

  async getMessage(id: string) {
    return prisma.message.findUnique({
      where: { id },
      include: { jobs: { orderBy: { createdAt: "desc" } } },
    })
  }

  async nextPendingJob() {
    const now = new Date()
    const job = await prisma.queueJob.findFirst({
      where: {
        status: QueueStatus.PENDING,
        nextRunAt: { lte: now },
        attempts: { lt: env.QUEUE_MAX_ATTEMPTS },
      },
      orderBy: { createdAt: "asc" },
      include: { message: true },
    })

    if (!job) {
      return null
    }

    return prisma.queueJob.update({
      where: { id: job.id },
      data: {
        status: QueueStatus.PROCESSING,
        lockedAt: now,
        attempts: { increment: 1 },
      },
      include: { message: true },
    })
  }

  async markCompleted(jobId: string, result: { providerMessageId?: string; providerResponse: string }) {
    await prisma.$transaction(async (tx) => {
      const job = await tx.queueJob.update({
        where: { id: jobId },
        data: { status: QueueStatus.COMPLETED, lastError: null },
      })

      await tx.message.update({
        where: { id: job.messageId },
        data: {
          status: MessageStatus.SENT,
          providerMessageId: result.providerMessageId,
          providerResponse: result.providerResponse,
          sentAt: new Date(),
          error: null,
        },
      })
    })
  }

  async markFailed(jobId: string, error: Error) {
    const job = await prisma.queueJob.findUniqueOrThrow({
      where: { id: jobId },
    })

    const shouldRetry = job.attempts < job.maxAttempts
    const nextRunAt = new Date(Date.now() + retryDelayMs(job.attempts))

    await prisma.$transaction(async (tx) => {
      await tx.queueJob.update({
        where: { id: jobId },
        data: {
          status: shouldRetry ? QueueStatus.PENDING : QueueStatus.FAILED,
          lastError: error.message,
          nextRunAt,
          lockedAt: null,
        },
      })

      await tx.message.update({
        where: { id: job.messageId },
        data: {
          status: shouldRetry ? MessageStatus.QUEUED : MessageStatus.FAILED,
          error: error.message,
        },
      })
    })
  }
}

function retryDelayMs(attempts: number): number {
  const seconds = Math.min(60, Math.pow(2, attempts) * 5)
  return seconds * 1000
}
