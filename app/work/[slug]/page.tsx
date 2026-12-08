import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/arrow";
import { Gallery, HeroRow } from "@/components/shots";
import { SitePage } from "@/components/site";
import { getProject, nextProject, pad, projectIndex, projects } from "@/lib/work";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} — NEL`,
    description: `${project.category} photography by NEL in Hồ Chí Minh City: ${project.title}, ${project.frames.length} frames.`,
    openGraph: { images: [project.frames[0].src] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = nextProject(project);

  return (
    <SitePage current="work" original>
      <header className="sheet-head">
        <div className="eyebrow">
          <Link className="framed" href="/work" transitionTypes={["nav-back"]}><Arrow dir="w" />All work</Link>
          <span>{project.category} — {pad(project.frames.length)} frames</span>
        </div>
        <div className="title-row">
          <h1 className="display">{project.title}</h1>
          <span className="num">({pad(projectIndex(project))}–{pad(projects.length)})</span>
        </div>
      </header>

      <Gallery project={project} />

      <section className="next" aria-label="Next project">
        <Link href={`/work/${next.slug}`} transitionTypes={["nav-forward"]} className="next-link">
          <span className="eyebrow">
            <span>Next project</span>
            <span>({pad(projectIndex(next))}–{pad(projects.length)})</span>
          </span>
          <span className="next-title">{next.title}<Arrow dir="e" /></span>
          <span className="next-cover">
            <HeroRow project={next} numbered={false} sizes="(max-width: 820px) 100vw, 50vw" />
          </span>
        </Link>
      </section>
    </SitePage>
  );
}
