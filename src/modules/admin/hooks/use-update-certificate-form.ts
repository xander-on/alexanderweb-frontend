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
  isActive    : true,
}

export const useUpdateCertificateForm = () => {

  const { getCerfiticatesQuery, updateCertificateMutation:mutation } = useCertificates(UseCertificateType.GET_ALL);
  const certificates = getCerfiticatesQuery.data ?? [];

  const { getTagsQuery } = useTags();
  const tagsOpts = getTagsQuery.data?.filter(t => t.isActive) ?? [];

  const [searchParams, setSearchParams] = useSearchParams();
  const updateId = searchParams.get("update");
  const certificate = certificates.find(c => c.token === updateId);
  const openModal = !!updateId;

  const [form, setForm] = useState(initialForm);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);


  useEffect(() => {
    if (!certificate) return;
    setForm({
      name        : certificate.name ?? "",
      link        : certificate.link ?? "",
      description : certificate.description ?? "",
      date        : certificate.date?.split("T")[0] ?? "",
      image       : null,
      tagIds      : certificate.tags?.map(t => t.id) ?? [],
      isActive    : certificate.isActive ?? true,
    });
  }, [certificate]);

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
    next.delete("update");
    setSearchParams(next);
  };

  const onSubmit = async () => {
    if (!updateId) return;

    try{
      let image: string | undefined;

      if (form.image){
        const { url } = await uploadFileAction({ file: form.image, type: 'certificates' });
        image = url;
      }

      mutation.mutate({
        id          : updateId,
        name        : form.name,
        link        : form.link,
        description : form.description,
        date        : form.date ?? null,
        image,
        tagIds      : form.tagIds,
        isActive    : form.isActive,
      }, {
        onSuccess: () => {
          onClose();
          toast.success("Certificate actualizado correctamente");
        },
        onError: () => toast.error("Error al actualizar el certificate")
      });

    }catch(err){
      console.log(err);
      toast.error("Error al actualizar el certificate");
    }
  };


  


  return {
    openModal, onClose,
    certificate,
    tagsOpts,
    form, setForm,
    previewUrl,
    onSubmit,
    mutation
  }
}