import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Switch,
  Textarea,
} from "@/libraries/neo_brutalist/components/ui";
import { MultiSelect } from "@/modules/shared/components/MultiSelect";
import { useUpdateCertificateForm } from "../../hooks/use-update-certificate-form";
import { DialogDescription } from "@radix-ui/react-dialog";
import { ImageFilePicker } from "@/modules/shared/components/ImageFilePicker";


export const UpdateCertificateModal = () => {

  const { 
    openModal, onClose,
    certificate, tagsOpts, 
    form, setForm,
    previewUrl,
    onSubmit,  mutation
  } = useUpdateCertificateForm();

  const isPending = mutation.isPending;
  const isDisabledSubmit =
    !form.name ||
    !form.description ||
    (!form.image && !certificate?.image) ||
    mutation.isPending;

  return (
    <Dialog 
      open={openModal} 
      onOpenChange={onClose}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Certificate</DialogTitle>
          <DialogDescription className="sr-only">Fill the fields to edit certificate</DialogDescription>
        </DialogHeader>
        {
          !certificate && <p>Certificate not found</p>
        }
        {
          certificate && 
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
              <Label>
                Name{" "}
                <span className="text-red-500" aria-hidden="true">*</span>
              </Label>
              <Input
                value={form.name}
                onChange={e => setForm(s => ({ ...s, name: e.target.value}) )}
                placeholder="Certificate name"
                aria-required="true"
                disabled={isPending}
              />
            </div>

            <div className="grid gap-2">
              <Label>
                Description{" "} 
                <span className="text-red-500" aria-hidden="true">*</span>
              </Label>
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
              <Label>
                Image 
                <span className="text-red-500" aria-hidden="true">*</span>
              </Label>

              <ImageFilePicker
                currentImageUrl={certificate.image}
                previewUrl={previewUrl}
                alt={certificate.name}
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
                onChange={e => setForm(s => ({ ...s, date: e.target.value }) )}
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
        }

        <DialogFooter className="mt-6 flex justify-end gap-2">
          <Button
            variant="neutral"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>

          {
            certificate && 
            <Button
              onClick={onSubmit}
              disabled={isDisabledSubmit}
            >
              Save
            </Button>
          }
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
