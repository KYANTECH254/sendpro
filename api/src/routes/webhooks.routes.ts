import { randomBytes } from "node:crypto"
import { Router } from "express"
import { z } from "zod"
import { prisma } from "../lib/prisma.js"

const webhookSchema = z.object({
  url: z.string().url(),
  events: z.array(z.string().min(1)).min(1),
})

export function webhooksRouter() {
  const router = Router()

  router.post("/webhooks", async (req, res, next) => {
    try {
      const payload = webhookSchema.parse(req.body)
      const webhook = await prisma.webhookEndpoint.create({
        data: {
          url: payload.url,
          events: JSON.stringify(payload.events),
          secret: `whsec_${randomBytes(24).toString("hex")}`,
        },
      })
      res.status(201).json(webhook)
    } catch (error) {
      next(error)
    }
  })

  router.get("/webhooks", async (_req, res, next) => {
    try {
      const webhooks = await prisma.webhookEndpoint.findMany({
        orderBy: { createdAt: "desc" },
      })
      res.json(webhooks)
    } catch (error) {
      next(error)
    }
  })

  return router
}
