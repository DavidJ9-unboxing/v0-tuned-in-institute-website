import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { signBlobUrl } from '@/lib/blob'

const ADULT_WORKBOOK_BLOB_URL =
  'https://23qdhfmbzswerwzl.private.blob.vercel-storage.com/workbooks/tuned-in-regulation-tools-for-adults-RDoz07N1LGua4jTF2oOECRGbyaEy0E.pdf'
const FILE_NAME = 'Tuned-In-Regulation-Tools-for-Adults.pdf'

/**
 * Complimentary adult workbook PDF for signed-in members. Bytes are proxied
 * (not redirected) because private Blob URLs carry a CSP that stops browsers'
 * PDF viewers from rendering them, which matters for iPad annotation apps.
 *
 * GET /api/workbooks/adults            → opens in the browser
 * GET /api/workbooks/adults?download=1 → saves the file
 */
export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user) {
    const signIn = new URL('/sign-in', request.url)
    signIn.searchParams.set('next', '/api/workbooks/adults')
    return NextResponse.redirect(signIn)
  }

  const download = new URL(request.url).searchParams.get('download') === '1'

  try {
    const signedUrl = await signBlobUrl(ADULT_WORKBOOK_BLOB_URL)
    const range = request.headers.get('range')
    const upstream = await fetch(signedUrl, {
      headers: range ? { Range: range } : {},
      cache: 'no-store',
    })
    if (!upstream.ok && upstream.status !== 206) {
      return NextResponse.json({ error: 'Could not load the workbook.' }, { status: 502 })
    }

    const headers = new Headers({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${FILE_NAME}"`,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'private, no-store',
    })
    const contentLength = upstream.headers.get('content-length')
    if (contentLength) headers.set('Content-Length', contentLength)
    const contentRange = upstream.headers.get('content-range')
    if (contentRange) headers.set('Content-Range', contentRange)

    return new NextResponse(upstream.body, { status: upstream.status, headers })
  } catch {
    return NextResponse.json({ error: 'Could not load the workbook.' }, { status: 500 })
  }
}
