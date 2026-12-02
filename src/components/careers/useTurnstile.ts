"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { CAPTCHA_SITE_KEY } from "@/components/careers/submit";

// The invisible captcha of the live job pages, unchanged in how it talks to
// Cloudflare: Turnstile is loaded with an explicit render, the widget is drawn
// in "execute" mode and only shows itself if Cloudflare wants an interaction.
// execute() does not return the token; it arrives through the widget's
// callback. A token can be checked only once and expires after five minutes,
// so the widget is reset before every attempt, or a retry would send a spent
// token.

type Turnstile = {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  reset(widget: string): void;
  execute(widget: string, options?: Record<string, unknown>): void;
  remove(widget: string): void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
    onTurnstileLoad?: () => void;
  }
}

const SCRIPT =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad";
const ACTION = "careers_apply";
const TIMEOUT_MS = 30000;

let loading: Promise<Turnstile> | null = null;

function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      window.onTurnstileLoad = () => resolve(window.turnstile as Turnstile);
      const s = document.createElement("script");
      s.src = SCRIPT;
      s.async = true;
      s.defer = true;
      s.onerror = () => {
        loading = null;
        reject(new Error("captcha_unavailable"));
      };
      document.head.appendChild(s);
    });
  }
  return loading;
}

type Pending = {
  resolve: (token: string) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
};

/** Draws the widget into `mount` and returns a function that gets a fresh token. */
export function useTurnstile(mount: RefObject<HTMLDivElement | null>) {
  const widget = useRef<string | null>(null);
  const pending = useRef<Pending | null>(null);

  const settle = useCallback((error: Error | null, token?: string) => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    clearTimeout(p.timer);
    if (error) p.reject(error);
    else p.resolve(token ?? "");
  }, []);

  useEffect(() => {
    if (!CAPTCHA_SITE_KEY) return;
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !mount.current || widget.current !== null) return;
        widget.current = turnstile.render(mount.current, {
          sitekey: CAPTCHA_SITE_KEY,
          action: ACTION,
          execution: "execute",
          appearance: "interaction-only",
          callback: (token: string) => settle(null, token),
          // returning true tells Turnstile the error has been handled
          "error-callback": () => {
            settle(new Error("captcha_error"));
            return true;
          },
          "expired-callback": () => settle(new Error("captcha_expired")),
          "timeout-callback": () => settle(new Error("captcha_timeout")),
        });
      })
      .catch(() => {
        // the form reports it when a token is asked for
      });
    return () => {
      cancelled = true;
      if (widget.current !== null) {
        window.turnstile?.remove(widget.current);
        widget.current = null;
      }
    };
  }, [mount, settle]);

  return useCallback((): Promise<string> => {
    if (!CAPTCHA_SITE_KEY) return Promise.resolve("");
    const turnstile = window.turnstile;
    const id = widget.current;
    if (!turnstile || id === null) return Promise.reject(new Error("captcha_unavailable"));
    return new Promise<string>((resolve, reject) => {
      settle(new Error("captcha_superseded"));
      const timer = setTimeout(() => settle(new Error("captcha_timeout")), TIMEOUT_MS);
      pending.current = { resolve, reject, timer };
      turnstile.reset(id);
      turnstile.execute(id, { action: ACTION });
    });
  }, [settle]);
}
