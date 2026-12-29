// Single source for project listings (header nav, mobile nav, home page).
// Order and copy come from content.json; only routing lives here.
import content from "../content.json";
import { BASE_URI } from "../consts";

export interface ProjectSummary {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
}

const { featuredProjects } = content.pages.home;

const withHref = (project: Omit<ProjectSummary, "href">): ProjectSummary => ({
  ...project,
  href: `${BASE_URI}/projects/${project.slug}`,
});

export const projects = featuredProjects.projects.map(withHref);
export const moreProjects = featuredProjects.more.map(withHref);
