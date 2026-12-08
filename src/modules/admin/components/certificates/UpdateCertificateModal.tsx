import {
  Dialog, DialogContent,
  DialogFooter, DialogHeader, DialogTitle,
} from "@/libraries/neo_brutalist/components/ui/dialog";
import { Button } from "@/libraries/neo_brutalist/components/ui/button";
import { Input } from "@/libraries/neo_brutalist/components/ui/input";
import { Label } from "@/libraries/neo_brutalist/components/ui/label";
import { Textarea } from "@/libraries/neo_brutalist/components/ui/textarea";
import { MultiSelect } from "@/modules/shared/components/MultiSelect";
import { useUpdateCertificateForm } from "../../hooks/use-update-certificate-form";
import { DialogDescription } from "@radix-ui/react-dialog";


export const UpdateCertificateModal = () => {

  const { 
    openModal, onClose,
    certificate, tagsOpts, 
    form, setForm,
    onSubmit,  mutation
  } = useUpdateCertificateForm();

  const isPending = mutation.isPending;
  const isDisabledSubmit = !form.name || mutation.isPending;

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
            <div className="grid gap-2">
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={e => setForm(s => ({ ...s, name: e.target.value}) )}
                placeholder="Certificate name"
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

            <div className="grid gap-2">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={e => setForm(s => ({ ...s, description: e.target.value}) )}
                placeholder="Description"
                rows={3}
                disabled={isPending}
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
              <Label>Tags</Label>
              <MultiSelect
                options={tagsOpts}
                value={form.tagIds}
                onChange={tagIds => setForm(s => ({ ...s, tagIds }) )}
                placeholder="Selecciona los tags"
              />
            </div>

            <div className="grid gap-2">
              <Label>Image</Label>

                <Input
                  type="file"
                  accept="image/*"
                  onChange={e => setForm(prev => ({ ...prev, image: e.target.files?.[0] ?? null }))}
                  disabled={isPending}
                />

                <div className="flex justify-around mt-2">
                  {
                    (certificate.image && !form.image) && 
                    <img 
                      src={certificate.image} 
                      alt={certificate.name} 
                      className="h-30 w-40 object-cover border border-border" 
                    />
                  }

                  {
                    (certificate.image && !form.image) && 
                    <img 
                      src={certificate.image} 
                      alt={certificate.name} 
                      className="h-30 w-40 object-cover border border-border" 
                    />
                  }

                </div>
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
