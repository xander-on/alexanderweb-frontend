import { backendApi } from "@/config/api/backendApi";

export const deleteProjectAction = async (id: string)
: Promise<void> => {

  try {
    await backendApi.delete(`/projects/${id}`);

  } catch (err) {
    console.log(err);
    throw "Error al eliminar el proyecto";
  }
}
