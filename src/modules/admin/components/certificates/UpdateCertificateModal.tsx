import { useRef } from "react";
import {
  Dialog, DialogContent,
  DialogFooter, DialogHeader, DialogTitle,
} from "@/libraries/neo_brutalist/components/ui/dialog";
import { Button } from "@/libraries/neo_brutalist/components/ui/button";
import { Input } from "@/libraries/neo_brutalist/components/ui/input";
import { Label } from "@/libraries/neo_brutalist/components/ui/label";
import { Textarea } from "@/libraries/neo_brutalist/components/ui/textarea";
import { Switch } from "@/libraries/neo_brutalist/components/ui/switch";
import { MultiSelect } from "@/modules/shared/components/MultiSelect";
import { useUpdateCertificateForm } from "../../hooks/use-update-certificate-form";
import { DialogDescription } from "@radix-ui/react-dialog";
import imageNotFound from "@/assets/images/generals/image-not-found.png";
import { RefreshCcw } from "lucide-react";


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

  const fileInputRef = useRef<HTMLInputElement>(null);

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

              <div className="flex items-center justify-center mt-2 gap-4">
                <div className="flex flex-col items-center gap-1">
                  <img
                    src={certificate.image || imageNotFound}
                    alt={certificate.name}
                    className="h-30 w-40 object-cover border border-border"
                  />
                  <span className="text-xs opacity-70">Current</span>
                </div>

                {
                  previewUrl &&
                  <div className="flex flex-col items-center gap-1">
                    <img
                      src={previewUrl}
                      alt="Nueva imagen"
                      className="h-30 w-40 object-cover border border-border"
                    />
                    <span className="text-xs opacity-70">New</span>
                  </div>
                }
                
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
