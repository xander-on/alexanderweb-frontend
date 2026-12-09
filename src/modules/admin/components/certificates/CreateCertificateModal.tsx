import {
  Button,
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
  Input, Label, Textarea,
} from "@/libraries/neo_brutalist/components/ui";
import { MultiSelect } from "@/modules/shared/components/MultiSelect";
import { DialogDescription } from "@radix-ui/react-dialog";
import { useCreateCertificateForm } from "../../hooks/use-create-certificate-form";
import { ImageFilePicker } from "@/modules/shared/components/ImageFilePicker";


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

            <ImageFilePicker
              previewUrl={previewUrl}
              alt={form.image?.name ?? "Imagen del certificado"}
              onChange={file => setForm(prev => ({ ...prev, image: file }))}
              disabled={isPending}
              required
            />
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
