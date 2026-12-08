import { backendApi } from "@/config/api/backendApi";
import type { UploadFileResponse } from "@/modules/shared/files/upload-file.response";

export interface FileUploadData{
  file   : File;
  type   : 'certificates' | 'projects';
  folder ?: string;
}

export const uploadFileAction = async (fileUploadData: FileUploadData)
: Promise<UploadFileResponse> => {

  try{
    const formData = new FormData();

    const { file, type, folder } = fileUploadData;

    formData.append("file", file);
    formData.append("type", type);
    folder && formData.append("folder", folder);

    const { data } = await backendApi.post<UploadFileResponse>("/files", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    if (!data) 
      throw "Error al subir la imagen";

    return data;
  }catch(err){
    console.log(err);
    throw "Error al subir la imagen";
  }
}
