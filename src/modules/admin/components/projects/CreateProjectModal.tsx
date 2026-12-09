import { useRef, type ChangeEvent } from "react";
import {
  Button,
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
  Input, Label, Textarea,
} from "@/libraries/neo_brutalist/components/ui";
import { MultiSelect } from "@/modules/shared/components/MultiSelect";
import { DialogDescription } from "@radix-ui/react-dialog";
import { RefreshCcw, X } from "lucide-react";
import imageNotFound from "@/assets/images/generals/image-not-found.png";
import { typeProjects } from "@/modules/projects/constants/project-icons";
import { capitalizeFirst } from "@/modules/shared/utils/setText";
import { useCreateProjectForm } from "../../hooks/use-create-project-form";

export const CreateProjectModal = () => {

  const {
    openModal, onClose,
    tagsOpts,
    form, setForm,
    previewUrl,
    galleryPreviews,
    removeGalleryImage,
    onSubmit,
    mutation
  } = useCreateProjectForm();

  const isPending = mutation.isPending;

  const isDisabledSubmit = !form.name
    || !form.description
    || !form.appType
    || !form.cover
    || mutation.isPending;

  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog
      open={openModal}
      onOpenChange={onClose}
    >
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
          <DialogDescription className="sr-only">Fill the fields to register a new project</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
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

          <div className="grid gap-2">
            <Label>URL Preview</Label>
            <Input
              value={form.urlPreview}
              onChange={e => setForm(s => ({ ...s, urlPreview: e.target.value }))}
              placeholder="https://..."
              disabled={isPending}
            />
          </div>

          <div className="grid gap-2">
            <Label>Cover <span className="text-red-500" aria-hidden="true">*</span></Label>

            <div className="flex items-center justify-center mt-2 gap-4">
              <div className="flex flex-col items-center gap-1">
                <img
                  src={previewUrl ?? imageNotFound}
                  alt={form.cover?.name ?? "Project cover"}
                  className="h-30 w-40 object-cover border border-border"
                />
                <span className="text-xs opacity-70">
                  {form.cover ? "New" : "No image"}
                </span>
              </div>

              <div className="w-4/12 flex justify-center">
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setForm(prev => ({ ...prev, cover: e.target.files?.[0] ?? null }))
                  }
                  aria-required="true"
                  disabled={isPending}
                />
                <Button
                  type="button"
                  variant="neutral"
                  onClick={() => coverInputRef.current?.click()}
                  disabled={isPending}
                >
                  Change
                  <RefreshCcw />
                </Button>
              </div>
            </div>
          </div>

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
                if (files.length === 0) return;
                setForm(s => ({ ...s, gallery: [...s.gallery, ...files] }));
                e.target.value = "";
              }}
              disabled={isPending}
            />

            <div className="flex flex-wrap gap-3">
              {galleryPreviews.map((url, index) => (
                <div key={url} className="relative">
                  <img
                    src={url}
                    alt={`Gallery ${index + 1}`}
                    className="h-24 w-32 object-cover border border-border"
                  />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(index)}
                    disabled={isPending}
                    className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-border bg-red-500 text-black cursor-pointer disabled:opacity-50"
                    aria-label={`Remove image ${index + 1}`}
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

          <div className="grid gap-2">
            <Label>Tags</Label>
            <MultiSelect
              options={tagsOpts}
              value={form.tagIds}
              onChange={tagIds => setForm(s => ({ ...s, tagIds }))}
              placeholder="Selecciona los tags"
            />
          </div>

        </div>

        <DialogFooter className="mt-6">
          <Button
            variant="neutral"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>

          <Button
            onClick={onSubmit}
            disabled={isDisabledSubmit}
          >
            Create
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
};
