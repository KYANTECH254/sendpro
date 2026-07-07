import { Router } from "express"
import { z } from "zod"
import { prisma } from "../lib/prisma.js"

const contactSchema = z.object({
  name: z.string().min(1),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  group: z.string().optional(),
})

export function contactsRouter() {
  const router = Router()

  router.post("/contacts", async (req, res, next) => {
    try {
      const payload = contactSchema.parse(req.body)
      const contact = await prisma.contact.create({ data: payload })
      res.status(201).json(contact)
    } catch (error) {
      next(error)
    }
  })

  router.get("/contacts", async (_req, res, next) => {
    try {
      const contacts = await prisma.contact.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
      })
      res.json(contacts)
    } catch (error) {
      next(error)
    }
  })

  return router
}
