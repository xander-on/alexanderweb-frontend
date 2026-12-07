import { getProjectsAction } from "./getProjects.action";
import type { Project } from "@/modules/projects/interfaces/project.entity";

export const getProjectBySlugAction = async (slug: string): Promise<Project | null> => {
  const response = await getProjectsAction();
  if (!response) return null;

  return response.find(project => project.slug === slug) ?? null;
}
