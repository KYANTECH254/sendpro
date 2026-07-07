import "dotenv/config"
import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  PORT: z.coerce.number().default(4000),
  API_MASTER_KEY: z.string().min(12),
  SES_SMTP_HOST: z.string().min(1),
  SES_SMTP_PORT: z.coerce.number().default(587),
  SES_SMTP_USER: z.string().optional(),
  SES_SMTP_PASSWORD: z.string().optional(),
  SES_DEFAULT_FROM_EMAIL: z.string().email(),
  ADVANTA_BASE_URL: z.string().url(),
  ADVANTA_API_KEY: z.string().optional(),
  ADVANTA_PARTNER_ID: z.string().optional(),
  ADVANTA_SENDER_ID: z.string().min(1),
  QUEUE_POLL_INTERVAL_MS: z.coerce.number().default(2500),
  QUEUE_MAX_ATTEMPTS: z.coerce.number().default(5),
})

export const env = envSchema.parse(process.env)
