# SendPro API

TypeScript Express API for SendPro messaging operations.

## Setup

1. Copy `.env.example` to `.env`.
2. Fill `API_MASTER_KEY`, Amazon SES SMTP credentials, and Advanta SMS credentials, including `ADVANTA_PARTNER_ID`.
3. Run:

```bash
pnpm install
pnpm prisma:generate
pnpm prisma:migrate
pnpm dev
```

## Queue behavior

`POST /api/v1/sms/send` and `POST /api/v1/email/send` return `202 Accepted` after writing a `Message` and `QueueJob` row. The worker polls pending jobs, sends through Advanta or Amazon SES, and retries failed jobs with exponential backoff up to `QUEUE_MAX_ATTEMPTS`.

## Auth

Use the master key while this API is still internal:

```http
Authorization: Bearer your-api-master-key
```

## Endpoints

- `POST /api/v1/sms/send`
- `POST /api/v1/email/send`
- `GET /api/v1/messages/:id`
- `GET /api/v1/balance`
- `POST /api/v1/contacts`
- `GET /api/v1/contacts`
- `POST /api/v1/webhooks`
- `GET /api/v1/webhooks`
