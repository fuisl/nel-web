import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { Arrow } from "./arrow";
import { ToneScope } from "./tone-scope";
import { ToneSwitch } from "./tone";

/** The header on every page but the home stage, which draws its own. */
export function SiteBar({ current, tone = true }: { current?: "work"; tone?: boolean }) {
  return (
    <header className="bar site-bar">
      <Link className="mark" href="/" transitionTypes={["nav-back"]} aria-label="NEL, home">
        NEL<span className="caret" aria-hidden="true">_</span>
      </Link>
      <span className="hide-sm">Photographer<br />Hồ Chí Minh City, GMT+7</span>
      <nav aria-label="Main" className="menu">
        <Link href="/work" aria-current={current === "work" ? "page" : undefined}>Work,</Link>
        <Link href="/#about" transitionTypes={["nav-back"]}>About,</Link>
        <a href="#contact">Contact</a>
      </nav>
      <div className="right bar-end">
        {tone && <ToneSwitch />}
        <span className="hide-sm">Bookings open<br />(C) 2026</span>
      </div>
    </header>
  );
}

/** Slides the page out and the next one in, in the direction the link points. */
export function PageShift({ children }: { children: ReactNode }) {
  const slide = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };
  return <ViewTransition enter={slide} exit={slide} default="none">{children}</ViewTransition>;
}

const profiles = [
  { key: "I.", label: "Instagram", handle: "@nel_khoe", href: "https://www.instagram.com/nel_khoe" },
  { key: "T.", label: "Phone / Zalo", handle: "(+84) 908 634 027", href: "tel:+84908634027" },
  { key: "E.", label: "Email", handle: "ngolamanhkhoa169@gmail.com", href: "mailto:ngolamanhkhoa169@gmail.com", lower: true },
];

/** Waits under the page and is uncovered as the page scrolls away. */
export function SiteFooter() {
  return (
    <footer className="site-foot" aria-label="Contact">
      <div className="foot-head">
        <p className="foot-mark" aria-label="NEL">NEL<span className="caret" aria-hidden="true">_</span></p>
        <p className="foot-kicker">Bookings open<br />Wedding, couple, brand, event</p>
      </div>
      <ul className="foot-links" aria-label="Contact links">
        {profiles.map((p) => (
          <li key={p.key}>
            <a href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <span className="row rule"><span>{p.key}</span><span>{p.label}</span></span>
              <span className={p.lower ? "foot-handle lower" : "foot-handle"}>{p.handle}<Arrow /></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="foot-base">
        <span>Hồ Chí Minh City, GMT+7</span>
        <span>© 2026 NEL</span>
      </div>
    </footer>
  );
}

/**
 * A page of the site: header, the page itself, and the footer under it.
 * `original` shows every photo in its own colour, with no B&W switch.
 */
export function SitePage({ current, original, children }: { current?: "work"; original?: boolean; children: ReactNode }) {
  const page = (
    <>
      <SiteBar current={current} tone={!original} />
      <div className="site-page">
        <main className="sheet">{children}</main>
        <SiteFooter />
        {/* Contact lands here: the very end, where the footer is fully uncovered. */}
        <span id="contact" />
      </div>
    </>
  );
  // The slide wraps everything: React only runs enter and exit on a ViewTransition with no
  // element above it. The header keeps still through it under its own transition name.
  return (
    <PageShift>
      {original ? <div className="site">{page}</div> : <ToneScope>{page}</ToneScope>}
    </PageShift>
  );
}
