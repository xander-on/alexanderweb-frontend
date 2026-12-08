import {
  Button,
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
  Input, Label, Textarea,
} from "@/libraries/neo_brutalist/components/ui";
import { MultiSelect } from "@/modules/shared/components/MultiSelect";
import { DialogDescription } from "@radix-ui/react-dialog";
import { useCreateCertificateForm } from "../../hooks/use-create-certificate-form";
import imageNotFound from "@/assets/images/generals/image-not-found.png";
import { useRef } from "react";
import { RefreshCcw } from "lucide-react";


export const CreateCertificateModal = () => {
  
  const {
    openModal, onClose,
    tagsOpts,
    form, setForm,
    previewUrl,
    onSubmit,
    mutation
  } = useCreateCertificateForm();

  const isPending = mutation.isPending;

  const isDisabledSubmit = !form.name 
    || !form.description 
    || !form.image 
    || mutation.isPending

  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog 
      open={openModal} 
      onOpenChange={onClose}
    >
      <DialogContent >
        <DialogHeader>
          <DialogTitle>Create Certificate</DialogTitle>
          <DialogDescription className="sr-only">Fill the fields to register a new certificate</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Name <span className="text-red-500" aria-hidden="true">*</span></Label>
            <Input 
              value={form.name} 
              onChange={e => setForm(s => ({ ...s, name: e.target.value}) )}
              placeholder="Certificate name" 
              aria-required="true"
              disabled={isPending}
            />
          </div>

          <div className="grid gap-2">
            <Label>Description <span className="text-red-500" aria-hidden="true">*</span></Label>
            <Textarea 
              value={form.description} 
              onChange={e => setForm(s => ({ ...s, description: e.target.value}) )} 
              placeholder="Description" 
              rows={3}
              aria-required="true"
              disabled={isPending}
            />
          </div>

          <div className="grid gap-2">
            <Label>Image <span className="text-red-500" aria-hidden="true">*</span></Label>

            <div className="flex items-center justify-center mt-2 gap-4">
              <div className="flex flex-col items-center gap-1">
                <img
                  src={previewUrl ?? imageNotFound}
                  alt={form.image?.name ?? "Imagen del certificado"}
                  className="h-30 w-40 object-cover border border-border"
                />
                <span className="text-xs opacity-70">
                  {form.image ? "New" : "No image"}
                </span>
              </div>

              <div className="w-4/12 flex justify-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => setForm(prev => ({ ...prev, image: e.target.files?.[0] ?? null }))}
                  aria-required="true"
                  disabled={isPending}
                />
                <Button
                  type="button"
                  variant="neutral"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isPending}
                >
                  Change
                  <RefreshCcw />
                </Button>
              </div>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Tags</Label>
            <MultiSelect
              options={tagsOpts}
              value={form.tagIds}
              onChange={tagIds => setForm(s => ({ ...s, tagIds }) )}
              placeholder="Selecciona los tags"
            />
          </div>

          <div className="grid gap-2">
            <Label>Date</Label>
            <Input 
              type="date" 
              value={form.date} 
              onChange={e => setForm(s => ({ ...s, date: e.target.value}) )} 
              disabled={isPending}
            />
          </div>

          <div className="grid gap-2">
            <Label>Link</Label>
            <Input 
              value={form.link} 
              onChange={e => setForm(s => ({ ...s, link: e.target.value}) )}
              placeholder="https://..." 
              disabled={isPending}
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
