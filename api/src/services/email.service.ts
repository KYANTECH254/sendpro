import nodemailer, { type Transporter } from "nodemailer"
import { env } from "../config/env.js"
import type { EmailPayload, SendResult } from "../types/send.js"

export class EmailService {
  private readonly transporter: Transporter

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: env.SES_SMTP_HOST,
      port: env.SES_SMTP_PORT,
      secure: env.SES_SMTP_PORT === 465,
      auth:
        env.SES_SMTP_USER && env.SES_SMTP_PASSWORD
          ? {
              user: env.SES_SMTP_USER,
              pass: env.SES_SMTP_PASSWORD,
            }
          : undefined,
    })
  }

  async send(payload: EmailPayload): Promise<SendResult> {
    const fromEmail = payload.from ?? env.SES_DEFAULT_FROM_EMAIL
    const response = await this.transporter.sendMail({
      from: fromEmail,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text ?? stripHtml(payload.html ?? ""),
    })

    return {
      provider: "amazon-ses-smtp",
      providerMessageId: response.messageId,
      providerResponse: JSON.stringify(response),
    }
  }
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
}
