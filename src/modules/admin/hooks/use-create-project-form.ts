import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useProjects } from "@/modules/projects/hooks/use-projects";
import type { CreateProjectGalleryItem } from "@/modules/projects/interfaces/create-project.request";
import { uploadFileAction } from "@/modules/shared/files/upload-file.action";
import { slugify } from "@/modules/shared/utils/slugify";
import { useTags } from "@/modules/tags/hooks/use-tags";

const initialForm = {
  name        : "",
  description : "",
  appType     : "web",
  urlPreview  : "",
  cover       : null as File | null,
  galleryFiles : [] as File[],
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
    const urls = form.galleryFiles.map(f => URL.createObjectURL(f));
    setGalleryPreviews(urls);
    return () => urls.forEach(u => URL.revokeObjectURL(u));
  }, [form.galleryFiles]);

  const onClose = () => {
    if (mutation.isPending) return;
    const next = new URLSearchParams(searchParams);
    next.delete("create");
    setSearchParams(next);
    setForm(initialForm);
  };

  const removeGalleryImage = (index: number) => {
    setForm(s => ({ ...s, galleryFiles: s.galleryFiles.filter((_, i) => i !== index) }));
  };

  const onSubmit = async () => {

    try {
      let cover = "";
      let coverPublicId: string | undefined;

      const projectFolder = slugify(form.name);

      if (form.cover) {
        const { url, publicId } = await uploadFileAction({ 
          file: form.cover, 
          type: "projects", 
          folder: projectFolder 
        });
        cover = url;
        coverPublicId = publicId;
      }

      const gallery: CreateProjectGalleryItem[] = [];
      for (const file of form.galleryFiles) {
        const { url, publicId } = await uploadFileAction({ 
          file, 
          type: "projects", 
          folder: `${projectFolder}/gallery` 
        });

        gallery.push({ url, publicId });
      }

      mutation.mutate(
        {
          name        : form.name,
          description : form.description,
          appType     : form.appType,
          urlPreview  : form.urlPreview || undefined,
          cover,
          coverPublicId,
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
