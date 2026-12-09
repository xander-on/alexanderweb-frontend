import { backendApi } from "@/config/api/backendApi";
import type { CreateProjectRequest } from "@/modules/projects/interfaces/create-project.request";

export const createProjectAction = async (payload: CreateProjectRequest)
: Promise<void> => {

  try {
    const { data } = await backendApi.post("/projects", payload);

    if (!data)
      throw "Error al crear el proyecto";

  } catch (err) {
    console.log(err);
    throw "Error al crear el proyecto";
  }
}
