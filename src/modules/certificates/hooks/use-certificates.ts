import { useMutation, useQuery } from "@tanstack/react-query";
import { getCertificatesAction } from "@/modules/certificates/actions/get-certificates.action";
import { createCertificateAction } from "@/modules/certificates/actions/create-certificate.action";
import { deleteCertificateAction } from "@/modules/certificates/actions/delete-certificate.action";
import { updateCertificateAction } from "@/modules/certificates/actions/update-certificate.action";
import { searchCertificatesAction, type SearchCertificatesFilters } from "../actions/search-certificates.action";
import type { Certificate } from "@/modules/certificates/interfaces/certificate.interface";

export enum UseCertificateType {
  GET_ALL = 'get-all',
  SEARCH  = 'search',
  BY_ID   = 'by-id',
  MUTATE  = 'mutate'
}

const staleTime = 100 * 60 * 5;

export const useCertificates = (filters:SearchCertificatesFilters ={}) => {

  const getCerfiticatesQuery = useQuery<Certificate[]>({
    queryKey: ['all-certificates'],
    queryFn: getCertificatesAction,
    staleTime,
    // enabled: queryKey === UseCertificateType.GET_ALL
  });

  const searchCertificatesQuery = useQuery<Certificate[]>({
    queryKey: ['search-certificates'],
    queryFn: () => searchCertificatesAction(filters),
    staleTime,
    // enabled: queryKey === UseCertificateType.SEARCH
  });

  const createCertificateMutation = useMutation({
    mutationFn: createCertificateAction,
    onSuccess: () => getCerfiticatesQuery.refetch(),
  });

  const deleteCertificateMutation = useMutation({
    mutationFn: deleteCertificateAction,
    onSuccess: () => getCerfiticatesQuery.refetch()
  });

  const updateCertificateMutation = useMutation({
    mutationFn: updateCertificateAction,
    onSuccess: () => getCerfiticatesQuery.refetch()
  });

  return {
    getCerfiticatesQuery,
    searchCertificatesQuery,

    createCertificateMutation,
    deleteCertificateMutation,
    updateCertificateMutation
  }
}