export interface SendResult {
  provider: string
  providerMessageId?: string
  providerResponse: string
}

export interface SmsPayload {
  to: string
  message: string
  senderId?: string
}

export interface EmailPayload {
  to: string
  subject: string
  html?: string
  text?: string
  from?: string
}
