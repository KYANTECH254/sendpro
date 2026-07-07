import type { NextFunction, Request, Response } from "express"
import { env } from "../config/env.js"

export function requireApiKey(req: Request, res: Response, next: NextFunction) {
  const header = req.header("authorization")
  const token = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : undefined

  if (token !== env.API_MASTER_KEY) {
    return res.status(401).json({ error: "Missing or invalid API key" })
  }

  return next()
}
