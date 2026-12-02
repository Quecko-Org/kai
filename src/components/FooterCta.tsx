"use client";

import { usePathname } from "next/navigation";

/** The footer's "Become the First". On the waitlist page the handover points
 *  it at #main, back up to the form already on the page; everywhere else it
 *  goes to the waitlist. The path is known when the page is prerendered, so
 *  the exported HTML already carries the right link. */
export default function FooterCta() {
  const onWaitlist = usePathname() === "/waitlist";
  return (
    <a className="btn3 of-cta" href={onWaitlist ? "#main" : "/waitlist"}>
      Become the First
    </a>
  );
}
