"use client";

import { useEffect, useRef, useState } from "react";
import WaitlistForm from "@/components/waitlist/WaitlistForm";

// The handover's waitlist dialog (#waitlist). On every inner page the header's
// "Become the First" links carry data-waitlist: a click opens this dialog
// instead of following the link. The link still goes to /waitlist where the
// dialog cannot open. As in the handover, reopening after a sign-up starts a
// fresh form, while a half-filled form is kept if the dialog was only closed.

/** True when the pointer is on the dimmed background, not on the popup. A
 *  press on the background reaches the <dialog> element itself, but so does a
 *  press on the popup's own scrollbar or edge, so the position is checked too. */
function onBackdrop(event: React.MouseEvent<HTMLDialogElement>): boolean {
  if (event.target !== event.currentTarget) return false;
  const box = event.currentTarget.getBoundingClientRect();
  return (
    event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
  );
}

export default function WaitlistDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [round, setRound] = useState(0);
  const signedUp = useRef(false);
  // where the mouse button went down, for the background click below
  const pressedOnBackdrop = useRef(false);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const trigger = (event.target as Element | null)?.closest?.("[data-waitlist]");
      const dlg = dialog.current;
      if (!trigger || !dlg || typeof dlg.showModal !== "function") return;
      event.preventDefault();
      if (signedUp.current) {
        signedUp.current = false;
        setRound((n) => n + 1);
      }
      if (!dlg.open) dlg.showModal();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <dialog
      className="kdlg"
      id="waitlist"
      aria-labelledby="wl-t"
      ref={dialog}
      // A click on the dimmed background closes the popup (team feedback doc,
      // task 7). Only a click that both starts and ends there: dragging to
      // select text in a field and letting go outside must not close it.
      onPointerDown={(event) => {
        pressedOnBackdrop.current = onBackdrop(event);
      }}
      onClick={(event) => {
        if (pressedOnBackdrop.current && onBackdrop(event)) event.currentTarget.close();
        pressedOnBackdrop.current = false;
      }}
    >
      <button
        className="kdlg__x"
        type="button"
        data-close=""
        aria-label="Close"
        onClick={() => dialog.current?.close()}
      >
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </button>
      <div className="kdlg__in">
        <h2 id="wl-t">Become the First</h2>
        <p>Be first to know when Kai opens in your country.</p>
        <WaitlistForm
          key={round}
          idPrefix="wl"
          where="dialog"
          onDone={() => {
            signedUp.current = true;
          }}
        />
      </div>
    </dialog>
  );
}
