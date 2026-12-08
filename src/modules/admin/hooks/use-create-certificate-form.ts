import { useCertificates, UseCertificateType } from "@/modules/certificates/hooks/use-certificates";
import { uploadFileAction } from "@/modules/shared/files/upload-file.action";
import { useTags } from "@/modules/tags/hooks/use-tags";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";

const initialForm = {
  name        : "",
  link        : "",
  description : "",
  date        : "",
  image       : null as File | null,
  tagIds      : [] as string[],
}


export const useCreateCertificateForm = () => {

  const { createCertificateMutation:mutation } = useCertificates();
  
  const { getTagsQuery } = useTags();
  const tagsOpts = getTagsQuery.data?.filter(t => t.isActive) ?? [];

  const [searchParams, setSearchParams] = useSearchParams();

  const openModal = searchParams.has("create");
  const [form, setForm] = useState(initialForm);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!form.image) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(form.image);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [form.image]);


  const onClose = () => {
    if (mutation.isPending) return;
    const next = new URLSearchParams(searchParams);
    next.delete("create");
    setSearchParams(next);
    setForm(initialForm);
  };

  const onSubmit = async () => {
    
    try{
      let image = "";
      
      if (form.image){
        const { url } = await uploadFileAction({file:form.image, type:'certificates'});
        image = url;
      }

      mutation.mutate(
        {
          name        : form.name,
          link        : form.link,
          description : form.description,
          date        : form.date,
          image,
          tagIds      : form.tagIds,
        }, 
        {
          onSuccess: () => {
            onClose();
            toast.success("Certificate creado correctamente");
          },
          onError: () => toast.error("Error al crear el certificate")
        }
      );

    }catch(err){
      console.log(err);
      toast.error("Error al crear el certificate");
    }
  };

  return {
    openModal, onClose,
    tagsOpts,
    form, setForm,
    previewUrl,
    onSubmit,
    mutation
  }
}