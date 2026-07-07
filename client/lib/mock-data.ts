// Centralized mock data for the SendPro dashboard.
// All data is fictional and for demonstration only.

export const account = {
  businessName: "Acme Distributors Ltd",
  userName: "James Mwangi",
  email: "james@acmedistributors.co.ke",
  plan: "Business",
  balanceKes: 48250,
  senderId: "ACMEDIST",
  avatarInitials: "JM",
}

export type DeliveryStatus =
  | "delivered"
  | "failed"
  | "pending"
  | "queued"
  | "bounced"
  | "sent"

export type Channel = "sms" | "email"

export const overviewStats = {
  smsToday: 12480,
  emailsToday: 8342,
  deliveryRate: 97.4,
  failedMessages: 214,
  balanceKes: 48250,
  apiRequestsToday: 34210,
  activeCampaigns: 6,
  monthlyUsagePct: 68,
}

export interface SmsLog {
  id: string
  recipient: string
  message: string
  senderId: string
  status: DeliveryStatus
  costKes: number
  sentAt: string
}

export const recentSms: SmsLog[] = [
  {
    id: "SMS-9F3A21",
    recipient: "+254712345678",
    message: "Your OTP code is 480912. Valid for 5 minutes.",
    senderId: "ACMEDIST",
    status: "delivered",
    costKes: 0.8,
    sentAt: "2026-07-06 09:42",
  },
  {
    id: "SMS-9F3A18",
    recipient: "+254733112233",
    message: "Dear customer, your order #4821 has shipped.",
    senderId: "ACMEDIST",
    status: "delivered",
    costKes: 0.8,
    sentAt: "2026-07-06 09:39",
  },
  {
    id: "SMS-9F3A05",
    recipient: "+254701998877",
    message: "Flash sale! 20% off all items this weekend only.",
    senderId: "ACMEDIST",
    status: "pending",
    costKes: 0.8,
    sentAt: "2026-07-06 09:35",
  },
  {
    id: "SMS-9F39F2",
    recipient: "+254799445566",
    message: "Payment of KES 2,500 received. Thank you.",
    senderId: "ACMEDIST",
    status: "failed",
    costKes: 0.0,
    sentAt: "2026-07-06 09:31",
  },
  {
    id: "SMS-9F39D0",
    recipient: "+254720334455",
    message: "Reminder: Your appointment is tomorrow at 10:00 AM.",
    senderId: "ACMEDIST",
    status: "delivered",
    costKes: 0.8,
    sentAt: "2026-07-06 09:28",
  },
]

export interface EmailLog {
  id: string
  recipient: string
  subject: string
  status: DeliveryStatus
  costKes: number
  sentAt: string
  bounceReason?: string
}

export const recentEmails: EmailLog[] = [
  {
    id: "EML-73BC90",
    recipient: "grace.wanjiru@gmail.com",
    subject: "Your July invoice is ready",
    status: "delivered",
    costKes: 0.2,
    sentAt: "2026-07-06 09:40",
  },
  {
    id: "EML-73BC71",
    recipient: "peter.otieno@company.co.ke",
    subject: "Welcome to Acme Distributors",
    status: "delivered",
    costKes: 0.2,
    sentAt: "2026-07-06 09:37",
  },
  {
    id: "EML-73BC55",
    recipient: "invalid.address@nodomain",
    subject: "Weekly product newsletter",
    status: "bounced",
    costKes: 0.0,
    sentAt: "2026-07-06 09:33",
    bounceReason: "Invalid recipient domain",
  },
  {
    id: "EML-73BC30",
    recipient: "mary.kamau@outlook.com",
    subject: "Password reset request",
    status: "delivered",
    costKes: 0.2,
    sentAt: "2026-07-06 09:30",
  },
  {
    id: "EML-73BC12",
    recipient: "full.inbox@yahoo.com",
    subject: "Your order confirmation #4821",
    status: "bounced",
    costKes: 0.0,
    sentAt: "2026-07-06 09:26",
    bounceReason: "Mailbox full",
  },
]

export interface Contact {
  id: string
  name: string
  phone: string
  email: string
  group: string
  status: "active" | "unsubscribed" | "bounced"
  createdAt: string
}

export const contacts: Contact[] = [
  {
    id: "C-1001",
    name: "Grace Wanjiru",
    phone: "+254712345678",
    email: "grace.wanjiru@gmail.com",
    group: "Customers",
    status: "active",
    createdAt: "2026-01-14",
  },
  {
    id: "C-1002",
    name: "Peter Otieno",
    phone: "+254733112233",
    email: "peter.otieno@company.co.ke",
    group: "Leads",
    status: "active",
    createdAt: "2026-02-02",
  },
  {
    id: "C-1003",
    name: "Mary Kamau",
    phone: "+254701998877",
    email: "mary.kamau@outlook.com",
    group: "Customers",
    status: "active",
    createdAt: "2026-02-19",
  },
  {
    id: "C-1004",
    name: "David Kiprono",
    phone: "+254799445566",
    email: "david.kiprono@gmail.com",
    group: "VIP",
    status: "unsubscribed",
    createdAt: "2026-03-08",
  },
  {
    id: "C-1005",
    name: "Aisha Hassan",
    phone: "+254720334455",
    email: "aisha.hassan@company.co.ke",
    group: "Leads",
    status: "active",
    createdAt: "2026-03-21",
  },
  {
    id: "C-1006",
    name: "Samuel Njoroge",
    phone: "+254711223344",
    email: "samuel.njoroge@yahoo.com",
    group: "Customers",
    status: "bounced",
    createdAt: "2026-04-11",
  },
]

export const contactGroups = [
  { name: "All Contacts", count: 8421 },
  { name: "Customers", count: 5210 },
  { name: "Leads", count: 2140 },
  { name: "VIP", count: 312 },
  { name: "Unsubscribed", count: 759 },
]

export type CampaignStatus =
  | "draft"
  | "scheduled"
  | "sending"
  | "completed"
  | "failed"

export interface Campaign {
  id: string
  name: string
  type: Channel
  recipients: number
  sent: number
  delivered: number
  failed: number
  status: CampaignStatus
  date: string
}

export const campaigns: Campaign[] = [
  {
    id: "CMP-501",
    name: "July Weekend Flash Sale",
    type: "sms",
    recipients: 5210,
    sent: 5210,
    delivered: 5088,
    failed: 122,
    status: "completed",
    date: "2026-07-05",
  },
  {
    id: "CMP-502",
    name: "Monthly Newsletter — July",
    type: "email",
    recipients: 8421,
    sent: 4200,
    delivered: 4021,
    failed: 179,
    status: "sending",
    date: "2026-07-06",
  },
  {
    id: "CMP-503",
    name: "VIP Early Access",
    type: "email",
    recipients: 312,
    sent: 0,
    delivered: 0,
    failed: 0,
    status: "scheduled",
    date: "2026-07-08",
  },
  {
    id: "CMP-504",
    name: "Payment Reminders Batch",
    type: "sms",
    recipients: 1420,
    sent: 0,
    delivered: 0,
    failed: 0,
    status: "draft",
    date: "2026-07-06",
  },
  {
    id: "CMP-505",
    name: "Q2 Feedback Survey",
    type: "email",
    recipients: 2140,
    sent: 2140,
    delivered: 0,
    failed: 2140,
    status: "failed",
    date: "2026-07-01",
  },
]

export interface Template {
  id: string
  name: string
  type: Channel
  category: string
  preview: string
  updatedAt: string
}

export const templates: Template[] = [
  {
    id: "T-01",
    name: "OTP Verification",
    type: "sms",
    category: "Transactional",
    preview: "Your OTP code is {{code}}. Valid for 5 minutes.",
    updatedAt: "2026-06-28",
  },
  {
    id: "T-02",
    name: "Order Shipped",
    type: "sms",
    category: "Transactional",
    preview: "Dear {{name}}, your order #{{order}} has shipped.",
    updatedAt: "2026-06-20",
  },
  {
    id: "T-03",
    name: "Weekend Promo",
    type: "sms",
    category: "Marketing",
    preview: "Flash sale! {{discount}}% off all items this weekend.",
    updatedAt: "2026-06-15",
  },
  {
    id: "T-04",
    name: "Welcome Email",
    type: "email",
    category: "Onboarding",
    preview: "Welcome to {{business}}! We're glad to have you.",
    updatedAt: "2026-06-30",
  },
  {
    id: "T-05",
    name: "Monthly Invoice",
    type: "email",
    category: "Transactional",
    preview: "Your {{month}} invoice of KES {{amount}} is ready.",
    updatedAt: "2026-06-25",
  },
  {
    id: "T-06",
    name: "Newsletter Layout",
    type: "email",
    category: "Marketing",
    preview: "This month's product updates and offers.",
    updatedAt: "2026-06-10",
  },
]

export interface DeliveryLogEntry {
  id: string
  channel: Channel
  recipient: string
  status: DeliveryStatus
  costKes: number
  providerResponse: string
  sentAt: string
}

export const deliveryLogs: DeliveryLogEntry[] = [
  {
    id: "MSG-A1B2C3",
    channel: "sms",
    recipient: "+254712345678",
    status: "delivered",
    costKes: 0.8,
    providerResponse: "DeliveredToTerminal",
    sentAt: "2026-07-06 09:42:11",
  },
  {
    id: "MSG-A1B2C1",
    channel: "email",
    recipient: "grace.wanjiru@gmail.com",
    status: "delivered",
    costKes: 0.2,
    providerResponse: "250 OK Accepted",
    sentAt: "2026-07-06 09:40:03",
  },
  {
    id: "MSG-A1B2B9",
    channel: "sms",
    recipient: "+254799445566",
    status: "failed",
    costKes: 0.0,
    providerResponse: "AbsentSubscriber",
    sentAt: "2026-07-06 09:31:52",
  },
  {
    id: "MSG-A1B2A7",
    channel: "email",
    recipient: "full.inbox@yahoo.com",
    status: "bounced",
    costKes: 0.0,
    providerResponse: "552 Mailbox full",
    sentAt: "2026-07-06 09:26:18",
  },
  {
    id: "MSG-A1B295",
    channel: "sms",
    recipient: "+254701998877",
    status: "pending",
    costKes: 0.8,
    providerResponse: "Submitted",
    sentAt: "2026-07-06 09:35:40",
  },
  {
    id: "MSG-A1B283",
    channel: "sms",
    recipient: "+254733112233",
    status: "delivered",
    costKes: 0.8,
    providerResponse: "DeliveredToTerminal",
    sentAt: "2026-07-06 09:39:07",
  },
  {
    id: "MSG-A1B271",
    channel: "email",
    recipient: "peter.otieno@company.co.ke",
    status: "delivered",
    costKes: 0.2,
    providerResponse: "250 OK Accepted",
    sentAt: "2026-07-06 09:37:22",
  },
  {
    id: "MSG-A1B25F",
    channel: "email",
    recipient: "invalid.address@nodomain",
    status: "bounced",
    costKes: 0.0,
    providerResponse: "550 No such domain",
    sentAt: "2026-07-06 09:33:14",
  },
]

export interface ApiKey {
  id: string
  name: string
  key: string
  created: string
  lastUsed: string
  requests: number
  permissions: string[]
}

export const apiKeys: ApiKey[] = [
  {
    id: "K-1",
    name: "Production Key",
    key: "sk_live_9a8b7c6d5e4f3g2h1i0j",
    created: "2026-01-10",
    lastUsed: "2026-07-06 09:41",
    requests: 1284210,
    permissions: ["Send SMS", "Send Email", "Read logs", "Manage contacts"],
  },
  {
    id: "K-2",
    name: "Staging Key",
    key: "sk_test_1a2b3c4d5e6f7g8h9i0j",
    created: "2026-03-22",
    lastUsed: "2026-07-05 16:20",
    requests: 88240,
    permissions: ["Send SMS", "Send Email", "Read logs"],
  },
]

export const apiPermissions = [
  "Send SMS",
  "Send Email",
  "Read logs",
  "Manage contacts",
  "Manage webhooks",
]

export interface Webhook {
  id: string
  url: string
  events: string[]
  secret: string
  status: "active" | "disabled"
}

export const webhooks: Webhook[] = [
  {
    id: "WH-1",
    url: "https://api.acmedistributors.co.ke/hooks/sendpro",
    events: ["sms.delivered", "sms.failed", "email.delivered"],
    secret: "whsec_4f8a2b1c9d3e6f7a",
    status: "active",
  },
  {
    id: "WH-2",
    url: "https://acmedistributors.co.ke/webhooks/payments",
    events: ["payment.success", "payment.failed"],
    secret: "whsec_1a9b8c7d6e5f4g3h",
    status: "active",
  },
]

export const webhookEvents = [
  "sms.delivered",
  "sms.failed",
  "email.delivered",
  "email.bounced",
  "payment.success",
  "payment.failed",
]

export interface WebhookAttempt {
  id: string
  event: string
  status: DeliveryStatus
  responseCode: number
  attemptedAt: string
}

export const webhookAttempts: WebhookAttempt[] = [
  {
    id: "WA-901",
    event: "sms.delivered",
    status: "delivered",
    responseCode: 200,
    attemptedAt: "2026-07-06 09:42",
  },
  {
    id: "WA-900",
    event: "sms.failed",
    status: "delivered",
    responseCode: 200,
    attemptedAt: "2026-07-06 09:31",
  },
  {
    id: "WA-899",
    event: "payment.success",
    status: "failed",
    responseCode: 500,
    attemptedAt: "2026-07-06 09:15",
  },
  {
    id: "WA-898",
    event: "email.bounced",
    status: "delivered",
    responseCode: 200,
    attemptedAt: "2026-07-06 09:04",
  },
]

export type PaymentMethod = "M-PESA" | "Card" | "Bank Transfer"
export type PaymentStatus = "success" | "pending" | "failed"

export interface Payment {
  id: string
  method: PaymentMethod
  amountKes: number
  status: PaymentStatus
  date: string
  receipt: string
}

export const payments: Payment[] = [
  {
    id: "TXN-88213",
    method: "M-PESA",
    amountKes: 20000,
    status: "success",
    date: "2026-07-01 08:12",
    receipt: "SGT4H8K2LP",
  },
  {
    id: "TXN-88190",
    method: "Card",
    amountKes: 50000,
    status: "success",
    date: "2026-06-18 14:40",
    receipt: "CARD-771029",
  },
  {
    id: "TXN-88175",
    method: "M-PESA",
    amountKes: 10000,
    status: "pending",
    date: "2026-07-06 09:50",
    receipt: "—",
  },
  {
    id: "TXN-88140",
    method: "Bank Transfer",
    amountKes: 100000,
    status: "success",
    date: "2026-05-30 11:05",
    receipt: "BNK-556231",
  },
  {
    id: "TXN-88120",
    method: "Card",
    amountKes: 25000,
    status: "failed",
    date: "2026-05-12 19:22",
    receipt: "—",
  },
]

export interface Invoice {
  id: string
  period: string
  amountKes: number
  status: "paid" | "due"
  date: string
}

export const invoices: Invoice[] = [
  { id: "INV-2026-06", period: "June 2026", amountKes: 84200, status: "paid", date: "2026-07-01" },
  { id: "INV-2026-05", period: "May 2026", amountKes: 79100, status: "paid", date: "2026-06-01" },
  { id: "INV-2026-04", period: "April 2026", amountKes: 91300, status: "paid", date: "2026-05-01" },
  { id: "INV-2026-07", period: "July 2026", amountKes: 31200, status: "due", date: "2026-08-01" },
]

export const smsUsageByDay = [
  { day: "Mon", sms: 9200, email: 6100 },
  { day: "Tue", sms: 10400, email: 7200 },
  { day: "Wed", sms: 11800, email: 6800 },
  { day: "Thu", sms: 12480, email: 8342 },
  { day: "Fri", sms: 13900, email: 9100 },
  { day: "Sat", sms: 7400, email: 4200 },
  { day: "Sun", sms: 5100, email: 3100 },
]

export const usageByMonth = [
  { month: "Feb", sms: 210000, email: 140000 },
  { month: "Mar", sms: 240000, email: 165000 },
  { month: "Apr", sms: 268000, email: 172000 },
  { month: "May", sms: 291000, email: 188000 },
  { month: "Jun", sms: 312000, email: 205000 },
  { month: "Jul", sms: 198000, email: 121000 },
]

export const failureReasons = [
  { reason: "Absent subscriber", count: 128 },
  { reason: "Invalid number", count: 64 },
  { reason: "Mailbox full", count: 41 },
  { reason: "Invalid domain", count: 33 },
  { reason: "Spam blocked", count: 18 },
]

export const topCampaigns = [
  { name: "July Weekend Flash Sale", delivered: 5088, rate: 97.7 },
  { name: "Monthly Newsletter — July", delivered: 4021, rate: 95.7 },
  { name: "Payment Reminders Batch", delivered: 1388, rate: 97.7 },
]

export const smsPricing = [
  { volume: "0 – 50,000", priceKes: 0.8 },
  { volume: "50,001 – 250,000", priceKes: 0.7 },
  { volume: "250,001 – 1,000,000", priceKes: 0.6 },
  { volume: "1,000,001+", priceKes: 0.5 },
]

export const emailPricing = [
  { volume: "0 – 100,000", priceKes: 0.2 },
  { volume: "100,001 – 500,000", priceKes: 0.15 },
  { volume: "500,001 – 2,000,000", priceKes: 0.1 },
  { volume: "2,000,001+", priceKes: 0.08 },
]

export const senderIds = [
  { id: "ACMEDIST", status: "approved" as const },
  { id: "ACME-PAY", status: "approved" as const },
  { id: "ACME-OTP", status: "pending" as const },
]

export const verifiedEmails = [
  { email: "noreply@acmedistributors.co.ke", status: "verified" as const },
  { email: "support@acmedistributors.co.ke", status: "verified" as const },
  { email: "billing@acmedistributors.co.ke", status: "pending" as const },
]

export const teamMembers = [
  { name: "James Mwangi", email: "james@acmedistributors.co.ke", role: "Owner" },
  { name: "Lucy Achieng", email: "lucy@acmedistributors.co.ke", role: "Admin" },
  { name: "Brian Mutua", email: "brian@acmedistributors.co.ke", role: "Developer" },
]

export const errorCodes = [
  { code: "400", meaning: "Bad Request", description: "The request was malformed or missing parameters." },
  { code: "401", meaning: "Unauthorized", description: "Missing or invalid API key." },
  { code: "402", meaning: "Payment Required", description: "Insufficient account balance." },
  { code: "403", meaning: "Forbidden", description: "API key lacks the required permission." },
  { code: "404", meaning: "Not Found", description: "The requested resource does not exist." },
  { code: "422", meaning: "Unprocessable Entity", description: "Invalid recipient or message content." },
  { code: "429", meaning: "Too Many Requests", description: "Rate limit exceeded." },
  { code: "500", meaning: "Server Error", description: "An unexpected error occurred on our end." },
]
