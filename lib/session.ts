import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { user as userTable } from '@/lib/db/schema'

export type SessionUser = {
  id: string
  name: string
  email: string
  role: string
  emailVerified: boolean
  mustChangePassword: boolean
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null
  const u = session.user as typeof session.user & {
    role?: string
    mustChangePassword?: boolean
  }
  let role = u.role ?? 'client'
  // Accounts can only be created by staff (public sign-up is disabled), and only
  // admins may create staff-domain accounts, so a verified @rootedrhythm.com
  // account is trusted as an admin. Persist it so the client session and Better
  // Auth's admin endpoints see the same role.
  if (role !== 'admin' && u.emailVerified && isStaffEmail(u.email)) {
    role = 'admin'
    await db.update(userTable).set({ role: 'admin' }).where(eq(userTable.id, u.id))
  }
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role,
    emailVerified: u.emailVerified,
    mustChangePassword: u.mustChangePassword ?? false,
  }
}

/** Require any signed-in user. Redirects to /sign-in if not authenticated. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser()
  if (!user) redirect('/sign-in')
  return user
}

/** Require an admin. Redirects clients to the library, guests to sign-in. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await getCurrentUser()
  if (!user) redirect('/sign-in')
  if (user.role !== 'admin') redirect('/library')
  return user
}

/** Roles that can create and manage client accounts. */
export const STAFF_ROLES = ['admin', 'therapist'] as const

/**
 * Rooted Rhythm team members all use a @rootedrhythm.com email, so anyone on
 * that domain automatically gets admin access without needing an admin to
 * change their role first (see getCurrentUser).
 */
export const STAFF_EMAIL_DOMAIN = 'rootedrhythm.com'

export function isStaffRole(role: string): boolean {
  return (STAFF_ROLES as readonly string[]).includes(role)
}

export function isStaffEmail(email: string): boolean {
  return email.trim().toLowerCase().endsWith(`@${STAFF_EMAIL_DOMAIN}`)
}

/** Whether a user can onboard clients — by role or by staff email domain. */
export function hasTherapistAccess(user: {
  role: string
  email: string
}): boolean {
  return isStaffRole(user.role) || isStaffEmail(user.email)
}

/**
 * Require a staff member (admin, therapist, or anyone on the staff email
 * domain). All can onboard clients; admins additionally get the full admin
 * dashboard. Redirects clients to the library and guests to sign-in.
 */
export async function requireStaff(): Promise<SessionUser> {
  const user = await getCurrentUser()
  if (!user) redirect('/sign-in')
  if (!hasTherapistAccess(user)) redirect('/library')
  return user
}
