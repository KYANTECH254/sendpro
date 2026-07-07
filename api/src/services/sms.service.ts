import { env } from "../config/env.js"
import type { SendResult, SmsPayload } from "../types/send.js"

export class SmsService {
  async send(payload: SmsPayload): Promise<SendResult> {
    if (!env.ADVANTA_API_KEY) {
      throw new Error("ADVANTA_API_KEY is not configured")
    }

    if (!env.ADVANTA_PARTNER_ID) {
      throw new Error("ADVANTA_PARTNER_ID is not configured")
    }

    const response = await fetch(`${env.ADVANTA_BASE_URL.replace(/\/$/, "")}/api/services/sendsms/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        apikey: env.ADVANTA_API_KEY,
        partnerID: env.ADVANTA_PARTNER_ID,
        message: payload.message,
        shortcode: payload.senderId ?? env.ADVANTA_SENDER_ID,
        mobile: payload.to.replace(/^\+/, ""),
      }),
    })

    const text = await response.text()

    if (!response.ok) {
      throw new Error(`Advanta SMS failed with ${response.status}: ${text}`)
    }

    return {
      provider: "advanta",
      providerMessageId: extractProviderId(text),
      providerResponse: text,
    }
  }
}

function extractProviderId(responseText: string): string | undefined {
  try {
    const parsed = JSON.parse(responseText) as Record<string, unknown>
    const directId = parsed.message_id ?? parsed.messageId ?? parsed.messageid ?? parsed.id
    if (typeof directId === "string" || typeof directId === "number") {
      return String(directId)
    }

    const responses = parsed.responses
    if (Array.isArray(responses)) {
      const first = responses[0] as Record<string, unknown> | undefined
      const responseId = first?.message_id ?? first?.messageId ?? first?.messageid ?? first?.id
      return typeof responseId === "string" || typeof responseId === "number"
        ? String(responseId)
        : undefined
    }

    return undefined
  } catch {
    return undefined
  }
}
