"use server"

import { createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

const COOKIE_NAME = "ic_admin"
const HMAC_MESSAGE = "ideal-clarity-admin-session-v1"
const SESSION_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

// Fallback used ONLY until the owner sets ADMIN_PASSWORD in the environment.
// This file is server-only, so the value never ships to the browser. Once
// ADMIN_PASSWORD is set, this legacy value stops working.
const LEGACY_PASSWORD = "idealclarity2025"

function getActivePassword(): string {
  return process.env.ADMIN_PASSWORD || LEGACY_PASSWORD
}

function sessionToken(password: string): string {
  return createHmac("sha256", password).update(HMAC_MESSAGE).digest("hex")
}

function safeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder()
  const bufA = encoder.encode(a)
  const bufB = encoder.encode(b)
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const active = getActivePassword()
  if (!password || !safeEqual(password, active)) {
    return false
  }

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, sessionToken(active), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  })
  return true
}

export async function isAdminAuthed(): Promise<boolean> {
  const cookieStore = await cookies()
  const value = cookieStore.get(COOKIE_NAME)?.value
  if (!value) return false
  return safeEqual(value, sessionToken(getActivePassword()))
}

export async function adminLogout(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}
