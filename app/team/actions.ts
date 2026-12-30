'use server'

import { randomBytes } from 'node:crypto'
import { and, eq, gt, like } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { user, verification } from '@/lib/db/schema'
import { STAFF_EMAIL_DOMAIN, isStaffEmail } from '@/lib/session'

export type TeamAccessState =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'sent'; email: string }

const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/
const RESEND_WINDOW_MS = 60 * 1000

/**
 * Self-serve onboarding and password resets for the Rooted Rhythm team.
 *
 * Anyone can request a link, but it only ever goes to the @rootedrhythm.com
 * inbox entered. A brand-new account starts unverified with a random password
 * nobody knows; it is verified (and becomes an admin) only once the link is
 * used, which proves the person controls that inbox.
 */
export async function requestTeamAccess(
  _prev: TeamAccessState,
  formData: FormData,
): Promise<TeamAccessState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const name = String(formData.get('name') ?? '').trim().slice(0, 100)

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { status: 'error', message: 'Enter a valid email address.' }
  }
  if (!isStaffEmail(email)) {
    return {
      status: 'error',
      message: `This page is for the Rooted Rhythm team. Use your @${STAFF_EMAIL_DOMAIN} email, or sign in with the account your care team set up.`,
    }
  }

  try {
    const [existing] = await db
      .select({ id: user.id })
      .from(user)
      .where(eq(user.email, email))
      .limit(1)

    let userId = existing?.id
    if (!userId) {
      await auth.api.createUser({
        body: {
          name: name || email.split('@')[0],
          email,
          password: randomBytes(32).toString('base64url'),
          // Promoted to admin by getCurrentUser once the email is verified.
          role: 'client' as 'admin',
        },
      })
      const [created] = await db
        .select({ id: user.id })
        .from(user)
        .where(eq(user.email, email))
        .limit(1)
      userId = created?.id
    }

    // Throttle repeat requests so the form can't be used to flood an inbox.
    const recentLink = userId
      ? await db
          .select({ id: verification.id })
          .from(verification)
          .where(
            and(
              like(verification.identifier, 'reset-password:%'),
              eq(verification.value, userId),
              gt(verification.createdAt, new Date(Date.now() - RESEND_WINDOW_MS)),
            ),
          )
          .limit(1)
      : []

    if (recentLink.length === 0) {
      await auth.api.requestPasswordReset({
        body: { email, redirectTo: '/reset-password' },
      })
    }
  } catch (err) {
    console.error('[team-access] request failed', err)
    return {
      status: 'error',
      message: 'Something went wrong sending your link. Please try again in a minute.',
    }
  }

  return { status: 'sent', email }
}
