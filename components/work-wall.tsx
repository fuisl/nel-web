"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./arrow";
import { Named } from "./shots";
import { categories, pad, projectIndex, projects, type Category } from "@/lib/work";

const THUMBS = 6;

/** Every project as a cover with its next frames beside it; hovering one dims the rest. */
export function WorkWall() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <nav className="filters" aria-label="Categories">
        {(["All", ...categories] as const).map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}<sup>{pad(c === "All" ? projects.length : projects.filter((p) => p.category === c).length)}</sup>
          </button>
        ))}
      </nav>

      <ol className="wall">
        {shown.map((p) => {
          const href = `/work/${p.slug}`;
          const hero = p.rows[0];
          const rest = p.frames.slice(hero.length);
          const thumbs = rest.slice(0, THUMBS);
          const more = rest.length - thumbs.length;
          return (
            <li key={p.slug} className="group">
              <header className="group-head">
                <span className="num">{pad(projectIndex(p))}</span>
                <Link href={href} transitionTypes={["nav-forward"]} className="group-title">{p.title}<Arrow /></Link>
                <span className="group-meta">{p.category} — {pad(p.frames.length)}</span>
              </header>
              <div className="tiles">
                <Link href={href} transitionTypes={["nav-forward"]} className="tile cover" aria-label={`${p.title}, open project`}>
                  {hero.map((f) => (
                    <Named key={f.id} slug={p.slug} frame={f}>
                      <span className="tile-media">
                        <Image src={f.src} alt="" fill sizes={`(max-width: 820px) ${Math.round(100 / hero.length)}vw, ${Math.round(50 / hero.length)}vw`} loading={p === shown[0] ? "eager" : undefined} />
                      </span>
                    </Named>
                  ))}
                </Link>
                {thumbs.map((f, i) => (
                  <Link key={f.id} href={href} transitionTypes={["nav-forward"]} className="tile" tabIndex={-1} aria-hidden="true">
                    <span className="tile-media">
                      <Image src={f.src} alt="" fill sizes="(max-width: 820px) 25vw, 16vw" />
                    </span>
                    {i === thumbs.length - 1 && more > 0 && <span className="tile-more">+{more}</span>}
                  </Link>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
