import Image from "next/image";
import { ViewTransition, type CSSProperties } from "react";
import { frameName, pad, type Frame, type Project } from "@/lib/work";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** A frame that keeps its identity across pages, so it can fly from one to the next. */
export function Named({ slug, frame, children }: { slug: string; frame: Frame; children: React.ReactNode }) {
  return <ViewTransition name={frameName(slug, frame.id)} share="morph" default="none">{children}</ViewTransition>;
}

function Shot({ slug, frame, n, sizes, priority, named }: { slug: string; frame: Frame; n?: number; sizes: string; priority?: boolean; named?: boolean }) {
  const media = (
    <div className="shot-media">
      <Image src={frame.src} alt="" fill sizes={sizes} loading={priority ? "eager" : undefined} fetchPriority={priority ? "high" : undefined} />
    </div>
  );
  return (
    <figure className="shot" style={{ "--r": frame.ratio } as Vars}>
      {/* Only hero frames fly between pages; naming every frame would make each navigation capture them all. */}
      {named ? <Named slug={slug} frame={frame}>{media}</Named> : media}
      {n !== undefined && <figcaption>{pad(n)}</figcaption>}
    </figure>
  );
}

/**
 * The opening row. A landscape hero fills it alone; a portrait hero shares it with the frames
 * that follow, so every project opens on a row of the same proportions.
 */
export function HeroRow({ project, numbered = true, sizes = "100vw", priority }: { project: Project; numbered?: boolean; sizes?: string; priority?: boolean }) {
  const row = project.rows[0];
  return (
    <div className="shots hero" style={{ "--n": row.length } as Vars}>
      {row.map((f, i) => (
        <Shot key={f.id} slug={project.slug} frame={f} named n={numbered ? i + 1 : undefined} sizes={row.length > 1 ? `(max-width: 820px) 50vw, ${Math.round(100 / row.length)}vw` : sizes} priority={priority} />
      ))}
    </div>
  );
}

/** Every row after the hero: frames keep their own shape and share one height across the row. */
export function Gallery({ project }: { project: Project }) {
  let n = project.rows[0].length;
  return (
    <div className="gallery">
      <HeroRow project={project} priority />
      {project.rows.slice(1).map((row) => {
        const sum = row.reduce((s, f) => s + f.ratio, 0);
        return (
          <div className="shots" key={row[0].id} style={{ "--sum": sum } as Vars}>
            {row.map((f) => (
              <Shot key={f.id} slug={project.slug} frame={f} n={++n} sizes={`(max-width: 820px) 100vw, ${Math.round((100 * f.ratio) / sum)}vw`} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
