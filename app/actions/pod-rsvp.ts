'use server'

import { Resend } from 'resend'
import { db } from '@/lib/db'
import { podRsvp } from '@/lib/db/schema'
import {
  POD_AGENDA,
  POD_SESSIONS,
  formatSessionDate,
  upcomingDates,
  type PodKey,
} from '@/lib/pod-sessions'

const POD_TEAM = ['pod@rootedrhythm.com', 'sophie@rootedrhythm.com']
const FROM = 'The Tuned In Institute <no-reply@tunedininstitute.org>'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type PodRsvpState = {
  status: 'idle' | 'success' | 'error'
  message: string
  pod?: PodKey
  dates?: string[]
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function clip(value: FormDataEntryValue | null, max: number) {
  return String(value ?? '').trim().slice(0, max)
}

export async function submitPodRsvp(
  _prev: PodRsvpState,
  formData: FormData,
): Promise<PodRsvpState> {
  // Honeypot: real visitors never see or fill this field.
  if (clip(formData.get('website'), 200)) {
    return { status: 'success', message: 'Thank you.' }
  }

  const name = clip(formData.get('name'), 120)
  const email = clip(formData.get('email'), 200).toLowerCase()
  const pod = clip(formData.get('pod'), 20) as PodKey

  if (!name) return { status: 'error', message: 'Please share your name.' }
  if (!EMAIL_PATTERN.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }
  if (!(pod in POD_SESSIONS)) {
    return { status: 'error', message: 'Please choose Wednesdays or Thursdays.' }
  }

  const allowed = upcomingDates(pod)
  const picked = new Set(formData.getAll('dates').map(String))
  const dates = allowed.filter((d) => picked.has(d))
  if (dates.length === 0) {
    return { status: 'error', message: 'Please choose at least one date you plan to join.' }
  }

  try {
    await db
      .insert(podRsvp)
      .values(dates.map((sessionDate) => ({ name, email, pod, sessionDate })))
      .onConflictDoNothing()
  } catch (error) {
    console.log('[v0] pod rsvp insert error:', error)
    return {
      status: 'error',
      message: 'Something went wrong saving your RSVP. Please try again or email pod@rootedrhythm.com.',
    }
  }

  const session = POD_SESSIONS[pod]
  const apiKey = process.env.RESEND_API_KEY
  if (apiKey) {
    const resend = new Resend(apiKey)
    const dateList = dates
      .map((d) => `<li style="margin:0 0 4px;">${formatSessionDate(d, 'long')}</li>`)
      .join('')
    const agenda = POD_AGENDA.map(
      (a) => `<li style="margin:0 0 4px;"><strong>${a.minutes} min:</strong> ${a.title}</li>`,
    ).join('')

    try {
      await resend.emails.send({
        from: FROM,
        to: email,
        replyTo: POD_TEAM[0],
        subject: `You're in: Parenting Pod, ${session.label} ${session.time}`,
        html: `
          <div style="font-family:Georgia,serif;color:#2a2a2a;line-height:1.6;max-width:560px;">
            <h2 style="color:#1b505a;margin:0 0 12px;">See you in the Parenting Pod, ${escapeHtml(name.split(' ')[0])}</h2>
            <p style="margin:0 0 16px;">${session.label}, ${session.time}. The link is the same every week:</p>
            <p style="margin:0 0 20px;"><a href="${session.meetUrl}" style="display:inline-block;background:#1b505a;color:#faf5ed;padding:10px 18px;border-radius:8px;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold;">Join on Google Meet</a><br><span style="font-size:13px;color:#5b574f;">${session.meetUrl}</span></p>
            <p style="margin:0 0 6px;font-weight:bold;">Your dates</p>
            <ul style="margin:0 0 20px;padding-left:20px;">${dateList}</ul>
            <p style="margin:0 0 6px;font-weight:bold;">How each 45 minutes flows</p>
            <ul style="margin:0 0 20px;padding-left:20px;">${agenda}</ul>
            <p style="margin:0 0 16px;">We suggest joining for 4 to 6 weeks in a row so the group can really support you. If you need to miss a week, no big deal. Try to block the time and make the space, and come whenever you're ready to join.</p>
            <p style="font-size:13px;color:#5b574f;margin:0;">Questions? Just reply to this email.</p>
          </div>`,
      })

      await resend.emails.send({
        from: FROM,
        to: POD_TEAM,
        replyTo: email,
        subject: `Pod RSVP: ${name} (${session.label})`,
        html: `
          <div style="font-family:Georgia,serif;color:#2a2a2a;line-height:1.6;max-width:560px;">
            <p style="margin:0 0 8px;"><strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}) RSVP'd for ${session.label}, ${session.time}:</p>
            <ul style="margin:0 0 12px;padding-left:20px;">${dateList}</ul>
            <p style="font-size:13px;color:#5b574f;margin:0;">See everyone by date under Therapist &rsaquo; Pod sign-ups.</p>
          </div>`,
      })
    } catch (error) {
      console.log('[v0] pod rsvp email error:', error)
    }
  }

  return {
    status: 'success',
    message: "You're in. We just emailed you the Google Meet link and your dates.",
    pod,
    dates,
  }
}
