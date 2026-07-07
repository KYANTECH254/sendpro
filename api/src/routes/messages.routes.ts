import { Router } from "express"
import { z } from "zod"
import { MessageQueueService } from "../services/message-queue.service.js"

const smsSchema = z.object({
  to: z.string().min(8),
  message: z.string().min(1).max(1600),
  senderId: z.string().min(1).max(11).optional(),
})

const emailSchema = z.object({
  to: z.string().email(),
  subject: z.string().min(1).max(200),
  html: z.string().optional(),
  text: z.string().optional(),
  from: z.string().email().optional(),
}).refine((value) => value.html || value.text, {
  message: "Either html or text is required",
  path: ["text"],
})

export function messagesRouter(queue: MessageQueueService) {
  const router = Router()

  router.post("/sms/send", async (req, res, next) => {
    try {
      const payload = smsSchema.parse(req.body)
      const message = await queue.enqueueSms(payload)
      res.status(202).json({
        id: message.id,
        status: message.status.toLowerCase(),
        channel: "sms",
        message: "Message queued",
      })
    } catch (error) {
      next(error)
    }
  })

  router.post("/email/send", async (req, res, next) => {
    try {
      const payload = emailSchema.parse(req.body)
      const message = await queue.enqueueEmail(payload)
      res.status(202).json({
        id: message.id,
        status: message.status.toLowerCase(),
        channel: "email",
        message: "Email queued",
      })
    } catch (error) {
      next(error)
    }
  })

  router.get("/messages/:id", async (req, res, next) => {
    try {
      const message = await queue.getMessage(req.params.id)
      if (!message) {
        return res.status(404).json({ error: "Message not found" })
      }
      return res.json(message)
    } catch (error) {
      next(error)
    }
  })

  router.get("/balance", (_req, res) => {
    res.json({
      currency: "KES",
      balance: 0,
      note: "Connect this endpoint to your billing ledger before production.",
    })
  })

  return router
}
