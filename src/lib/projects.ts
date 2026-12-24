import projectsData from "$lib/generated/projects.json";

export interface Project {
  slug: string;
  title: string;
  /** YYYY-MM-DD. Only the month and year are shown. */
  date: string;
  description: string;
  image: string;
  imageAlt: string;
  try?: string;
  code?: string;
  writeup?: string;
}

/** All projects, newest first. */
export const projects: Project[] = projectsData;

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

export function monthYear(date: string): string {
  const [year, month] = date.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}
