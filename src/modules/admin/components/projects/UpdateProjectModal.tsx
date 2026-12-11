import { useRef, type ChangeEvent } from "react";
import {
  Button,
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
  Input, Label, Switch, Textarea,
} from "@/libraries/neo_brutalist/components/ui";
import { DialogDescription } from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { MultiSelect } from "@/modules/shared/components/MultiSelect";
import { ImageFilePicker } from "@/modules/shared/components/ImageFilePicker";
import { typeProjects } from "@/modules/projects/constants/project-icons";
import { capitalizeFirst } from "@/modules/shared/utils/setText";
import { useUpdateProjectForm } from "../../hooks/use-update-project-form";

export const UpdateProjectModal = () => {

  const {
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
  } = useUpdateProjectForm();

  const isPending = mutation.isPending;

  const isDisabledSubmit = !form.name
    || !form.description
    || !form.appType
    || mutation.isPending;

  const galleryInputRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog
      open={openModal}
      onOpenChange={onClose}
    >
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Project</DialogTitle>
          <DialogDescription className="sr-only">Fill the fields to edit the project</DialogDescription>
        </DialogHeader>

        {!project && <p>Project not found</p>}

        {project && (
          <div className="grid gap-4">

            <div className="flex items-center justify-end gap-2">
              <Label>Active</Label>
              <Switch
                checked={form.isActive}
                onCheckedChange={checked => setForm(s => ({ ...s, isActive: checked }))}
                disabled={isPending}
              />
            </div>

            <div className="grid gap-2">
              <Label>Name <span className="text-red-500" aria-hidden="true">*</span></Label>
              <Input
                value={form.name}
                onChange={e => setForm(s => ({ ...s, name: e.target.value }))}
                placeholder="Project name"
                aria-required="true"
                disabled={isPending}
              />
            </div>

            <div className="grid gap-2">
              <Label>Description <span className="text-red-500" aria-hidden="true">*</span></Label>
              <Textarea
                value={form.description}
                onChange={e => setForm(s => ({ ...s, description: e.target.value }))}
                placeholder="Description"
                rows={4}
                aria-required="true"
                disabled={isPending}
              />
            </div>

            <div className="grid gap-2">
              <Label>App Type <span className="text-red-500" aria-hidden="true">*</span></Label>
              <select
                value={form.appType}
                onChange={e => setForm(s => ({ ...s, appType: e.target.value }))}
                disabled={isPending}
                aria-required="true"
                className="flex h-11 w-full rounded-base border-2 border-border bg-secondary-background px-4 py-2 text-sm text-foreground shadow-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {typeProjects.map(t => (
                  <option key={t.value} value={t.value}>
                    {capitalizeFirst(t.value)}
                  </option>
                ))}
              </select>
            </div>

            <hr />

            <div className="grid gap-2">
              <Label>Cover</Label>

              <ImageFilePicker
                currentImageUrl={project.cover}
                previewUrl={previewUrl}
                alt={form.cover?.name ?? project.name}
                onChange={file => setForm(prev => ({ ...prev, cover: file }))}
                disabled={isPending}
              />
            </div>

            <hr />

            <div className="grid gap-2">
              <Label>Gallery</Label>

              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const files = Array.from(e.target.files ?? []);
                  addGalleryFiles(files);
                  e.target.value = "";
                }}
                disabled={isPending}
              />

              <div className="flex flex-wrap gap-3">
                {existingGallery.map(item => (
                  <div key={item.id} className="relative">
                    <img
                      src={item.url}
                      alt="Gallery"
                      className="h-24 w-32 object-cover border border-border"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingGalleryItem(item.id)}
                      disabled={isPending}
                      className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-border bg-red-500 text-black cursor-pointer disabled:opacity-50"
                      aria-label="Remove image"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}

                {galleryPreviews.map((url, index) => (
                  <div key={url} className="relative">
                    <img
                      src={url}
                      alt={`New gallery ${index + 1}`}
                      className="h-24 w-32 object-cover border border-border"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewGalleryItem(index)}
                      disabled={isPending}
                      className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-border bg-red-500 text-black cursor-pointer disabled:opacity-50"
                      aria-label={`Remove new image ${index + 1}`}
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  disabled={isPending}
                  className="flex h-24 w-32 items-center justify-center rounded-base border-2 border-dashed border-border text-sm opacity-70 cursor-pointer hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  + Add images
                </button>
              </div>
            </div>

            <hr />

            <div className="grid gap-2">
              <Label>Tags</Label>
              <MultiSelect
                options={tagsOpts}
                value={form.tagIds}
                onChange={tagIds => setForm(s => ({ ...s, tagIds }))}
                placeholder="Selecciona los tags"
              />
            </div>

            <div className="grid gap-2">
              <Label>URL Preview</Label>
              <Input
                value={form.urlPreview}
                onChange={e => setForm(s => ({ ...s, urlPreview: e.target.value }))}
                placeholder="https://..."
                disabled={isPending}
              />
            </div>

          </div>
        )}

        <DialogFooter className="mt-6 flex justify-end gap-2">
          <Button
            variant="neutral"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>

          {project && (
            <Button
              onClick={onSubmit}
              disabled={isDisabledSubmit}
            >
              Save
            </Button>
          )}
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
};
