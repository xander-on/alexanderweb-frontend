import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useProjects } from "@/modules/projects/hooks/use-projects";
import type { UpdateProjectGalleryItem } from "@/modules/projects/interfaces/update-project.request";
import { uploadFileAction } from "@/modules/shared/files/upload-file.action";
import { slugify } from "@/modules/shared/utils/slugify";
import { useTags } from "@/modules/tags/hooks/use-tags";

const initialForm = {
  name        : "",
  description : "",
  appType     : "web",
  urlPreview  : "",
  cover       : null as File | null,
  tagIds      : [] as string[],
  isActive    : true,
};

export const useUpdateProjectForm = () => {

  const { getProjectsQuery, updateProjectMutation: mutation } = useProjects();
  const projects = getProjectsQuery.data ?? [];

  const { getTagsQuery } = useTags();
  const tagsOpts = getTagsQuery.data?.filter(t => t.isActive) ?? [];

  const [searchParams, setSearchParams] = useSearchParams();
  const updateId = searchParams.get("update");
  const project = projects.find(p => p.id === updateId);
  const openModal = !!updateId;

  const [form, setForm] = useState(initialForm);
  const [existingGallery, setExistingGallery] = useState<{ id: string; url: string }[]>([]);
  const [newGallery, setNewGallery] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);

  useEffect(() => {
    if (!project) return;
    setForm({
      name        : project.name ?? "",
      description : project.description ?? "",
      appType     : project.appType ?? "web",
      urlPreview  : project.urlPreview ?? "",
      cover       : null,
      tagIds      : project.tags.map(t => t.id),
      isActive    : project.isActive ?? true,
    });
    setExistingGallery(project.galleryItems);
    setNewGallery([]);
  }, [project]);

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
    const urls = newGallery.map(f => URL.createObjectURL(f));
    setGalleryPreviews(urls);
    return () => urls.forEach(u => URL.revokeObjectURL(u));
  }, [newGallery]);

  const onClose = () => {
    if (mutation.isPending) return;
    const next = new URLSearchParams(searchParams);
    next.delete("update");
    setSearchParams(next);
    setForm(initialForm);
    setExistingGallery([]);
    setNewGallery([]);
  };

  const addGalleryFiles = (files: File[]) => {
    if (files.length === 0) return;
    setNewGallery(prev => [...prev, ...files]);
  };

  const removeExistingGalleryItem = (id: string) => {
    setExistingGallery(prev => prev.filter(item => item.id !== id));
  };

  const removeNewGalleryItem = (index: number) => {
    setNewGallery(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async () => {
    if (!updateId) return;

    try {
      let cover: string | undefined;
      let coverPublicId: string | undefined;

      const projectFolder = slugify(form.name);

      if (form.cover) {
        const uploaded = await uploadFileAction({
          file   : form.cover,
          type   : "projects",
          folder : projectFolder
        });
        cover = uploaded.url;
        coverPublicId = uploaded.publicId;
      }

      const gallery: UpdateProjectGalleryItem[] = existingGallery.map(item => ({ id: item.id }));

      for (const file of newGallery) {
        const uploaded = await uploadFileAction({
          file,
          type   : "projects",
          folder : `${projectFolder}/gallery`
        });
        gallery.push({ url: uploaded.url, publicId: uploaded.publicId });
      }

      mutation.mutate(
        {
          id          : updateId,
          name        : form.name,
          description : form.description,
          appType     : form.appType,
          urlPreview  : form.urlPreview,
          cover,
          coverPublicId,
          gallery,
          tagIds      : form.tagIds,
          isActive    : form.isActive,
        },
        {
          onSuccess: () => {
            onClose();
            toast.success("Project actualizado correctamente");
          },
          onError: () => toast.error("Error al actualizar el project")
        }
      );

    } catch (err) {
      console.log(err);
      toast.error("Error al actualizar el project");
    }
  };

  return {
    openModal, onClose,
    project,
    tagsOpts,
    form, setForm,
    previewUrl,
    existingGallery,
    galleryPreviews,
    addGalleryFiles,
    removeExistingGalleryItem,
    removeNewGalleryItem,
    onSubmit,
    mutation
  };
}
