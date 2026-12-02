"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { COUNTRIES } from "@/components/waitlist/countries";

// The handover asks for a native <select> styled by `.fld select`. With 199
// countries that list needs a search box, so this is a custom listbox instead:
// closed, it is drawn exactly like the handover's select (see waitlist.css);
// open, it adds a search field and the list. Keyboard and screen reader
// behaviour follow the ARIA "select-only combobox with a filter" pattern, as
// the live waitlist's picker did. The careers form uses it for phone country
// codes, with its own list (options).

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Names that start with the query first, then names with a word that starts
 *  with it ("kingdom", or "44" for "United Kingdom (+44)" in the phone codes),
 *  then names that contain it anywhere ("Angola (+244)"). */
function filter(query: string, options: readonly string[]): string[] {
  const q = fold(query.trim());
  if (!q) return options.slice();
  const wordStart = new RegExp("[^a-z0-9]" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const starts: string[] = [];
  const words: string[] = [];
  const contains: string[] = [];
  for (const name of options) {
    const f = fold(name);
    if (f.startsWith(q)) starts.push(name);
    else if (wordStart.test(f)) words.push(name);
    else if (f.includes(q)) contains.push(name);
  }
  return starts.concat(words, contains);
}

function highlight(name: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return name;
  const i = fold(name).indexOf(fold(q));
  if (i < 0) return name;
  return (
    <>
      {name.slice(0, i)}
      <mark>{name.slice(i, i + q.length)}</mark>
      {name.slice(i + q.length)}
    </>
  );
}

type Props = {
  id: string;
  labelId: string;
  value: string;
  onChange: (country: string) => void;
  invalid: boolean;
  describedBy: string;
  placeholder?: string;
  triggerRef?: Ref<HTMLButtonElement>;
  /** The choices; the 199 countries of the waitlist unless given. */
  options?: readonly string[];
};

export default function CountrySelect({
  id,
  labelId,
  value,
  onChange,
  invalid,
  describedBy,
  placeholder = "Choose from list",
  triggerRef,
  options = COUNTRIES,
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  // Moving through the list with the keyboard scrolls the active option into
  // view; pointing at an option with the mouse must not.
  const scrollActive = useRef(true);

  const shown = open ? filter(query, options) : [];
  const listId = id + "-list";
  const optionId = (i: number) => id + "-opt-" + i;

  function openList() {
    if (open) return;
    const chosen = options.indexOf(value);
    setQuery("");
    setActive(chosen >= 0 ? chosen : 0);
    scrollActive.current = true;
    setOpen(true);
  }

  function closeList(focusButton = true) {
    if (!open) return;
    setOpen(false);
    if (focusButton) buttonRef.current?.focus();
  }

  function choose(country: string) {
    onChange(country);
    closeList();
  }

  function search(next: string) {
    setQuery(next);
    // While searching, the first result is the active one.
    const results = filter(next, options);
    const chosen = results.indexOf(value);
    setActive(results.length === 0 ? -1 : next.trim() ? 0 : chosen >= 0 ? chosen : 0);
    scrollActive.current = true;
    if (listRef.current) listRef.current.scrollTop = 0;
  }

  function move(to: number) {
    scrollActive.current = true;
    setActive(to);
  }

  // The search field takes focus as soon as the list opens, and the whole list
  // is brought into view: in the waitlist dialog it would otherwise hang past
  // the dialog's bottom edge until the dialog was scrolled.
  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  useEffect(() => {
    if (!open || !scrollActive.current || active < 0) return;
    listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active, query]);

  // A press anywhere outside closes the list without moving focus.
  useEffect(() => {
    if (!open) return;
    function onDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div className={open ? "kcombo is-open" : "kcombo"} ref={rootRef}>
      <button
        ref={(el) => {
          buttonRef.current = el;
          if (typeof triggerRef === "function") triggerRef(el);
          else if (triggerRef) triggerRef.current = el;
        }}
        type="button"
        id={id}
        className="kcombo__btn"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId + " " + id}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? closeList() : openList())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openList();
          }
        }}
      >
        <span className="kcombo__val">{value || placeholder}</span>
        {/* the shape and size of the arrow Chrome draws on the design's select */}
        <svg className="kcombo__caret" width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
          <path d="M1 0.9L5 4.9L9 0.9" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>

      {open && (
        <div className="kcombo__panel" ref={panelRef}>
          <div className="kcombo__search">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search countries"
              autoComplete="off"
              spellCheck={false}
              aria-label="Search countries"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={active >= 0 ? optionId(active) : undefined}
              value={query}
              onChange={(event) => search(event.target.value)}
              onKeyDown={(event) => {
                const n = shown.length;
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  if (n) move((active + 1) % n);
                } else if (event.key === "ArrowUp") {
                  event.preventDefault();
                  if (n) move((active - 1 + n) % n);
                } else if (event.key === "Home") {
                  event.preventDefault();
                  if (n) move(0);
                } else if (event.key === "End") {
                  event.preventDefault();
                  if (n) move(n - 1);
                } else if (event.key === "Enter") {
                  event.preventDefault();
                  if (active >= 0 && shown[active]) choose(shown[active]);
                } else if (event.key === "Escape") {
                  // Closes the list only, not the waitlist dialog around it.
                  event.preventDefault();
                  event.stopPropagation();
                  closeList();
                } else if (event.key === "Tab") {
                  closeList(false);
                }
              }}
            />
          </div>
          <ul className="kcombo__list" id={listId} role="listbox" aria-labelledby={labelId} ref={listRef}>
            {shown.map((name, i) => (
              <li
                key={name}
                id={optionId(i)}
                role="option"
                aria-selected={name === value}
                className={i === active ? "kcombo__opt is-active" : "kcombo__opt"}
                // mousedown, not click, so the search field keeps focus; on
                // touch screens it only fires for a tap, never for a scroll.
                onMouseDown={(event) => {
                  event.preventDefault();
                  choose(name);
                }}
                onMouseMove={() => {
                  if (i === active) return;
                  scrollActive.current = false;
                  setActive(i);
                }}
              >
                <span>{highlight(name, query)}</span>
                {name === value && (
                  <svg className="kcombo__tick" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2.5 7.5l3 3 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="kcombo__empty">No countries match that search.</p>}
        </div>
      )}
    </div>
  );
}
