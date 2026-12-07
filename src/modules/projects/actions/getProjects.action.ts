import { backendApi } from "@/config/api/backendApi";
import { ProjectMapper } from "@/modules/projects/mappers/project.mapper";
import type { Project } from "@/modules/projects/interfaces/project.entity";
import type { ProjectResponse } from "@/modules/projects/interfaces/project.response";
import type { Paginated } from "@/modules/shared/interfaces/paginated.reponse";

export const getProjectsAction = async (): Promise<Project[] | null> => {

  try {
    const { data } = await backendApi.get<Paginated<ProjectResponse>>("/projects/search", {
      params: { limit: 100 }
    });

    if (!data) return null;

    return data.data.map(project => ProjectMapper.fromResponseToProject(project));

  } catch (error) {
    console.log('error al cargar los proyectos', error);
    return null;
  }
}
