import type { Metadata } from "next";
import { SitePage } from "@/components/site";
import { WorkWall } from "@/components/work-wall";
import { pad, projects } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work — NEL",
  description: "Concept, couple, event and brand photography by NEL in Hồ Chí Minh City.",
};

export default function WorkPage() {
  return (
    <SitePage current="work">
      <header className="sheet-head">
        <div className="title-row">
          <h1 className="display">Work</h1>
          <span className="num">({pad(projects.length)})</span>
        </div>
      </header>
      <WorkWall />
    </SitePage>
  );
}
