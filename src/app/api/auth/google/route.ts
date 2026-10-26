import { NextRequest, NextResponse } from 'next/server';

const MAX_CREDENTIAL_LENGTH = 4096;

const invalidCredential = () =>
  NextResponse.json({ error: 'A Google credential is required.' }, { status: 400 });

const verificationFailed = () =>
  NextResponse.json(
    { error: 'Google sign-in failed. Please try again.' },
    { status: 401 }
  );

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return invalidCredential();
  }

  const credential =
    body && typeof body === 'object' && 'credential' in body
      ? (body as { credential?: unknown }).credential
      : undefined;

  if (
    typeof credential !== 'string' ||
    credential.length === 0 ||
    credential.length > MAX_CREDENTIAL_LENGTH
  ) {
    return invalidCredential();
  }

  const clientId =
    process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!clientId) {
    return NextResponse.json(
      { error: 'Google sign-in is not configured.' },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`,
      { cache: 'no-store' }
    );

    if (!response.ok) return verificationFailed();

    const payload = (await response.json()) as Record<string, unknown>;
    const issuer = payload.iss;
    const expiresAt = Number(payload.exp) * 1000;
    const emailVerified =
      payload.email_verified === 'true' || payload.email_verified === true;

    if (
      payload.aud !== clientId ||
      (issuer !== 'accounts.google.com' &&
        issuer !== 'https://accounts.google.com') ||
      !Number.isFinite(expiresAt) ||
      expiresAt <= Date.now() ||
      !emailVerified
    ) {
      return verificationFailed();
    }

    const sub = payload.sub;
    const email = payload.email;

    if (
      typeof sub !== 'string' ||
      sub.length === 0 ||
      typeof email !== 'string' ||
      email.length === 0
    ) {
      return verificationFailed();
    }

    const emailPrefix = email.split('@')[0];
    const name =
      typeof payload.name === 'string' && payload.name.trim()
        ? payload.name.trim()
        : emailPrefix;
    const picture = typeof payload.picture === 'string' ? payload.picture : '';

    return NextResponse.json({ sub, email, name, picture });
  } catch {
    return verificationFailed();
  }
}
