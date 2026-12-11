import { backendApi } from "@/config/api/backendApi";
import { ProjectMapper } from "@/modules/projects/mappers/project.mapper";
import type { Project } from "@/modules/projects/interfaces/project.entity";
import type { ProjectResponse } from "@/modules/projects/interfaces/project.response";
import type { Paginated } from "@/modules/shared/interfaces/paginated.reponse";

export interface SearchProjectsFilters {
  id     ?: string;
  slug   ?: string;
  search ?: string;
  page   ?: number;
  size   ?: number;
}

export const searchProjectsAction = async (
  filters: SearchProjectsFilters
): Promise<Project[]> => {

  try {
    const { data } = await backendApi.get<Paginated<ProjectResponse>>("/projects/search", {
      params: filters
    });

    if (!data) return [];

    return data.data.map(project => ProjectMapper.fromResponseToProject(project));

  } catch (error) {
    console.log('error al buscar los proyectos', error);
    return [];
  }
}
