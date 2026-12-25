'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PublicUser, signInWithGoogle } from '@/lib/auth';

interface GoogleSignInButtonProps {
  onSuccess: (result: { user: PublicUser; isNew: boolean }) => void;
  onError: (message: string) => void;
  text?: 'signin_with' | 'signup_with' | 'continue_with';
}

type GoogleCredentialResponse = { credential?: string };

type GoogleIdentityServices = {
  accounts: {
    id: {
      initialize: (options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        ux_mode?: 'popup';
      }) => void;
      renderButton: (
        parent: HTMLElement,
        options: {
          theme: 'outline';
          size: 'large';
          shape: 'pill';
          width: number;
          text: 'signin_with' | 'signup_with' | 'continue_with';
          locale?: string;
        }
      ) => void;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleIdentityServices;
  }
}

const GOOGLE_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';
let scriptPromise: Promise<void> | null = null;

const loadGoogleScript = (): Promise<void> => {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Đăng nhập bằng Google hiện không khả dụng.'));
  }

  if (window.google?.accounts?.id) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const handleLoad = () => {
      if (window.google?.accounts?.id) {
        resolve();
        return;
      }

      scriptPromise = null;
      reject(new Error('Không thể tải công cụ đăng nhập Google.'));
    };

    const handleError = () => {
      scriptPromise = null;
      reject(new Error('Không thể tải công cụ đăng nhập Google.'));
    };

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${GOOGLE_SCRIPT_SRC}"]`
    );

    if (existing) {
      if (window.google?.accounts?.id) {
        resolve();
        return;
      }

      existing.addEventListener('load', handleLoad, { once: true });
      existing.addEventListener('error', handleError, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = GOOGLE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });
    document.head.appendChild(script);
  });

  return scriptPromise;
};

const GoogleGIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 18 18"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="#4285F4"
      d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.258h2.909c1.702-1.567 2.683-3.874 2.683-6.614z"
    />
    <path
      fill="#34A853"
      d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.909-2.259c-.806.54-1.837.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A9 9 0 0 0 9 18z"
    />
    <path
      fill="#FBBC05"
      d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A9 9 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
    />
    <path
      fill="#EA4335"
      d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A9 9 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
    />
  </svg>
);

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  onSuccess,
  onError,
  text = 'continue_with',
}) => {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const callbacksRef = useRef({ onSuccess, onError });
  const mountedRef = useRef(true);
  const verifyingRef = useRef(false);

  const [width, setWidth] = useState(320);
  const [ready, setReady] = useState(false);
  const [verifying, setVerifying] = useState(false);

  callbacksRef.current = { onSuccess, onError };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!clientId) return;

    const container = containerRef.current;
    if (!container) return;

    const updateWidth = () => {
      const measured = Math.round(
        container.getBoundingClientRect().width || 320
      );
      const next = Math.min(400, Math.max(200, measured));
      setWidth((previous) => (previous === next ? previous : next));
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, [clientId]);

  useEffect(() => {
    if (!clientId) return;

    let cancelled = false;
    setReady(false);

    loadGoogleScript()
      .then(() => {
        if (cancelled) return;

        const google = window.google;
        if (!google?.accounts?.id) {
          throw new Error('Không thể tải công cụ đăng nhập Google.');
        }

        google.accounts.id.initialize({
          client_id: clientId,
          ux_mode: 'popup',
          callback: async (response) => {
            if (verifyingRef.current) return;

            if (!response.credential) {
              callbacksRef.current.onError(
                'Đăng nhập Google không thành công. Vui lòng thử lại.'
              );
              return;
            }

            verifyingRef.current = true;
            if (mountedRef.current) setVerifying(true);

            try {
              const res = await fetch('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ credential: response.credential }),
              });

              let payload: unknown = null;
              try {
                payload = await res.json();
              } catch {
                // A non-JSON error response falls back to the generic message below.
              }

              if (!res.ok) {
                const message =
                  payload &&
                  typeof payload === 'object' &&
                  'error' in payload &&
                  typeof (payload as { error?: unknown }).error === 'string'
                    ? (payload as { error: string }).error
                    : 'Đăng nhập Google không thành công. Vui lòng thử lại.';
                throw new Error(message);
              }

              if (!payload || typeof payload !== 'object') {
                throw new Error('Đăng nhập Google không thành công. Vui lòng thử lại.');
              }

              const data = payload as Record<string, unknown>;
              if (
                typeof data.sub !== 'string' ||
                typeof data.email !== 'string'
              ) {
                throw new Error('Đăng nhập Google không thành công. Vui lòng thử lại.');
              }

              const result = signInWithGoogle({
                sub: data.sub,
                email: data.email,
                name:
                  typeof data.name === 'string'
                    ? data.name
                    : data.email.split('@')[0],
                picture:
                  typeof data.picture === 'string' && data.picture
                    ? data.picture
                    : undefined,
              });

              callbacksRef.current.onSuccess(result);
            } catch (err) {
              callbacksRef.current.onError(
                err instanceof Error
                  ? err.message
                  : 'Đăng nhập Google không thành công. Vui lòng thử lại.'
              );
            } finally {
              verifyingRef.current = false;
              if (mountedRef.current) setVerifying(false);
            }
          },
        });

        setReady(true);
      })
      .catch((err) => {
        if (cancelled) return;
        callbacksRef.current.onError(
          err instanceof Error
            ? err.message
            : 'Không thể tải công cụ đăng nhập Google.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [clientId]);

  useEffect(() => {
    if (!ready) return;

    const google = window.google;
    const container = buttonRef.current;
    if (!google?.accounts?.id || !container) return;

    container.replaceChildren();
    google.accounts.id.renderButton(container, {
      theme: 'outline',
      size: 'large',
      shape: 'pill',
      width,
      text,
      locale: 'vi',
    });
  }, [ready, text, width]);

  if (!clientId) {
    return (
      <div className="w-full">
        <button
          type="button"
          disabled
          className="flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-[var(--ui-field-line)] bg-[var(--ui-surface)] px-4 text-sm font-extrabold text-[var(--ui-muted)] cursor-not-allowed"
        >
          <GoogleGIcon />
          Tiếp tục với Google
        </button>
        <p className="mt-1.5 text-center text-[11px] text-[var(--ui-muted)]">
          Google chưa được cấu hình để đăng nhập.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full min-h-[44px]">
      <div
        ref={buttonRef}
        className={`flex min-h-[44px] w-full justify-center ${
          verifying ? 'pointer-events-none opacity-0' : ''
        }`}
      />
      {verifying && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 rounded-full border border-[var(--ui-field-line)] bg-[var(--ui-surface)] text-sm font-bold text-[var(--ui-muted)]">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--ui-line)] border-t-[var(--ui-accent)]" />
          Đang đăng nhập…
        </div>
      )}
    </div>
  );
};
