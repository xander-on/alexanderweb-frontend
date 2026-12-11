import { backendApi } from "@/config/api/backendApi";
import type { UpdateProjectRequest } from "../interfaces/update-project.request";


export const updateProjectAction = async (payload: UpdateProjectRequest)
: Promise<void> => {

  const { id, ...body } = payload;

  try{
    await backendApi.patch(`/projects/${id}`, body);

  }catch(err){
    console.log(err);
    throw "Error al actualizar el proyecto";
  }
}
