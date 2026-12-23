import { pgTable, text, timestamp, boolean, serial, integer } from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  // Added by the admin plugin:
  role: text('role').notNull().default('client'),
  banned: boolean('banned').notNull().default(false),
  banReason: text('banReason'),
  banExpires: timestamp('banExpires'),
  // True for admin-created accounts using a temporary password. When set, the
  // member is prompted to choose their own password after signing in.
  mustChangePassword: boolean('mustChangePassword').notNull().default(false),
  // The staff member (admin or therapist) who created this account. Lets a
  // therapist see the clients they onboarded. Null for the original admin and
  // any self-created/seed accounts.
  createdById: text('createdById'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  // Added by the admin plugin (impersonation):
  impersonatedBy: text('impersonatedBy'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- App tables ------------------------------------------------------------
// Content library: sections (e.g. "Tuned In Teens") contain ordered lessons.
// A lesson is either a video (Blob URL) or an article (rich text body).
//
// Sections can optionally be grouped under a collection (e.g. the multi-part
// "Tuned In Parenting (2–12)" course, whose Introduction + Modules are each a
// section). Sections with a null collectionId are standalone and appear as
// their own top-level card in the library.

export const collection = pgTable('collection', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  description: text('description'),
  hidden: boolean('hidden').notNull().default(false),
  position: integer('position').notNull().default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const section = pgTable('section', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  description: text('description'),
  // Optional parent collection. Null = standalone top-level section.
  collectionId: integer('collectionId'),
  // Order within the parent collection (used on the collection page).
  collectionPosition: integer('collectionPosition').notNull().default(0),
  // Course sections show a "Course" badge and count their items as "lessons";
  // non-course sections count their items as "resources" instead.
  isCourse: boolean('isCourse').notNull().default(false),
  // Hidden sections (and their lessons) never appear in the library, but their
  // content is still fed to Remi as background knowledge for answering questions.
  hidden: boolean('hidden').notNull().default(false),
  position: integer('position').notNull().default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const lesson = pgTable('lesson', {
  id: serial('id').primaryKey(),
  sectionId: integer('sectionId').notNull(),
  // "video" | "article" | "link" | "document"
  kind: text('kind').notNull().default('video'),
  title: text('title').notNull(),
  description: text('description'),
  // For videos: the Blob URL of the uploaded file.
  videoUrl: text('videoUrl'),
  // For articles: the body text/markdown.
  body: text('body'),
  // For links: an external URL (e.g. a course transcript or blog post).
  externalUrl: text('externalUrl'),
  // For documents: the Blob URL of the uploaded file and its original name.
  fileUrl: text('fileUrl'),
  fileName: text('fileName'),
  // Hidden lessons never appear in the library, but are still fed to Remi as
  // background knowledge for answering questions.
  hidden: boolean('hidden').notNull().default(false),
  // Sub-items share the previous main item's number with a letter suffix in the
  // viewer (e.g. a "1b" extended version listed under item "1"). Purely cosmetic
  // numbering — they're still ordinary lessons.
  isSubItem: boolean('isSubItem').notNull().default(false),
  position: integer('position').notNull().default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

// Members who signed up for a parenting pod (parents of kids or teens) or an
// adult self-care & connection group. Staff review these to form groups.
export const groupInterest = pgTable('group_interest', {
  id: serial('id').primaryKey(),
  userId: text('userId').references(() => user.id, { onDelete: 'set null' }),
  name: text('name').notNull(),
  email: text('email').notNull(),
  groupType: text('groupType').notNull(),
  childAge: text('childAge'),
  goals: text('goals'),
  availability: text('availability'),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

// Drop-in RSVPs for the weekly Parenting Pods. One row per family per session
// date. `pod` is a key from POD_SESSIONS; `sessionDate` is YYYY-MM-DD (MT).
export const podRsvp = pgTable('pod_rsvp', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  pod: text('pod').notNull(),
  sessionDate: text('sessionDate').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

// Admin-curated featured content shown on the public resources page. Each row
// points to a lesson and can override its presentation with a custom headline
// and blurb. `position` controls display order.
export const featured = pgTable('featured', {
  id: serial('id').primaryKey(),
  lessonId: integer('lessonId')
    .notNull()
    .unique()
    .references(() => lesson.id, { onDelete: 'cascade' }),
  headline: text('headline'),
  blurb: text('blurb'),
  position: integer('position').notNull().default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})
