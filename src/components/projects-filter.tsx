import { projectCategories } from "@/lib/site";
import { ProjectsCarousel } from "./sections";
import { ProjectFilter } from "./interactive";

/* The cards are rendered once on the server; the filter buttons only hide and show them,
   so the browser does not have to rebuild the project list itself. */
export function ProjectsWithFilter() {
  return (
    <ProjectFilter categories={projectCategories}>
      <ProjectsCarousel />
    </ProjectFilter>
  );
}
