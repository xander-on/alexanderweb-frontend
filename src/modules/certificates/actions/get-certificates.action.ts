import { backendApi }        from "@/config/api/backendApi";
import { CertificateMapper } from "@/modules/certificates/mappers/certificate.mapper";
import type { Certificate }  from "@/modules/certificates/interfaces/certificate.interface";
import type { CertificateResponse } from "../interfaces/certificate.response";

export const getCertificatesAction = async (): Promise<Certificate[]> => {

  try{
    const { data } = await backendApi.get<CertificateResponse[]>("/certificates");

    if (!data) 
      throw "Error al obtener los certificados";

    return data.map(c => CertificateMapper.fromResponseToCertificate(c));

  }catch(err){
    console.log(err);
    throw "Error al obtener los certificados";
  }
}
