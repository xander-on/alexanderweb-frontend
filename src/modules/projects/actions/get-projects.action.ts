import { backendApi }           from "@/config/api/backendApi";
import { ProjectMapper }        from "@/modules/projects/mappers/project.mapper";
import type { Project }         from "@/modules/projects/interfaces/project.entity";
import type { ProjectResponse } from "@/modules/projects/interfaces/project.response";

export const getProjectsAction = async (): Promise<Project[]> => {

  try {
    const { data } = await backendApi.get<ProjectResponse[]>("/projects");

    if (!data) return [];

    return data.map(project => ProjectMapper.fromResponseToProject(project));

  } catch (error) {
    console.log('error al cargar los proyectos', error);
    return [];
  }
}
