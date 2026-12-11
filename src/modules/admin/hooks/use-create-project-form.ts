import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useProjects } from "@/modules/projects/hooks/use-projects";
import { uploadFileAction } from "@/modules/shared/files/upload-file.action";
import { useTags } from "@/modules/tags/hooks/use-tags";

const initialForm = {
  name        : "",
  description : "",
  appType     : "web",
  urlPreview  : "",
  cover       : null as File | null,
  gallery     : [] as File[],
  tagIds      : [] as string[],
};

export const useCreateProjectForm = () => {

  const { createProjectMutation: mutation } = useProjects();

  const { getTagsQuery } = useTags();
  const tagsOpts = getTagsQuery.data?.filter(t => t.isActive) ?? [];

  const [searchParams, setSearchParams] = useSearchParams();

  const openModal = searchParams.has("create");
  const [form, setForm] = useState(initialForm);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);

  useEffect(() => {
    if (!form.cover) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(form.cover);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [form.cover]);

  useEffect(() => {
    const urls = form.gallery.map(f => URL.createObjectURL(f));
    setGalleryPreviews(urls);
    return () => urls.forEach(u => URL.revokeObjectURL(u));
  }, [form.gallery]);

  const onClose = () => {
    if (mutation.isPending) return;
    const next = new URLSearchParams(searchParams);
    next.delete("create");
    setSearchParams(next);
    setForm(initialForm);
  };

  const removeGalleryImage = (index: number) => {
    setForm(s => ({ ...s, gallery: s.gallery.filter((_, i) => i !== index) }));
  };

  const onSubmit = async () => {

    try {
      let cover = "";

      const projectName = form.name.trim().toUpperCase().replace(/\s+/g, '-');;

      if (form.cover) {
        const { url } = await uploadFileAction({ 
          file: form.cover, 
          type: "projects", 
          folder: projectName 
        });
        cover = url;
      }

      const gallery: string[] = [];
      for (const file of form.gallery) {
        const { url } = await uploadFileAction({ 
          file, 
          type: "projects", 
          folder: `${projectName}/gallery` 
        });

        gallery.push(url);
      }

      mutation.mutate(
        {
          name        : form.name,
          description : form.description,
          appType     : form.appType,
          urlPreview  : form.urlPreview || undefined,
          cover,
          gallery,
          tagIds      : form.tagIds,
        },
        {
          onSuccess: () => {
            onClose();
            toast.success("Project creado correctamente");
          },
          onError: () => toast.error("Error al crear el proyecto")
        }
      );

    } catch (err) {
      console.log(err);
      toast.error("Error al crear el proyecto");
    }
  };

  return {
    openModal, onClose,
    tagsOpts,
    form, setForm,
    previewUrl,
    galleryPreviews,
    removeGalleryImage,
    onSubmit,
    mutation
  };
}
