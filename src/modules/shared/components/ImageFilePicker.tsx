import { useRef, type ChangeEvent } from "react";
import { RefreshCcw } from "lucide-react";
import { Button }     from "@/libraries/neo_brutalist/components/ui";
import imageNotFound  from "@/assets/images/generals/image-not-found.png";

interface Props {
  previewUrl?      : string | null;
  currentImageUrl? : string | null;
  alt?             : string;
  onChange         : (file: File | null) => void;
  disabled?        : boolean;
  required?        : boolean;
}

export const ImageFilePicker = ({
  previewUrl,
  currentImageUrl,
  alt = "Image",
  onChange,
  disabled,
  required,
}: Props) => {

  const inputRef = useRef<HTMLInputElement>(null);
  const isEdit = currentImageUrl !== undefined;

  return (
    <div className="flex items-center justify-center mt-2 gap-4">
      <div className="flex flex-col items-center gap-1">
        <img
          src={(isEdit ? (currentImageUrl || imageNotFound) : (previewUrl ?? imageNotFound))}
          alt={alt}
          className="h-30 w-40 object-cover border border-border"
        />
        <span className="text-xs opacity-70">
          {isEdit ? "Current" : (previewUrl ? "New" : "No image")}
        </span>
      </div>

      {isEdit && previewUrl && (
        <div className="flex flex-col items-center gap-1">
          <img
            src={previewUrl}
            alt="Nueva imagen"
            className="h-30 w-40 object-cover border border-border"
          />
          <span className="text-xs opacity-70">New</span>
        </div>
      )}

      <div className="w-4/12 flex justify-center">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.files?.[0] ?? null)}
          aria-required={required}
          disabled={disabled}
        />
        <Button
          type="button"
          variant="neutral"
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
        >
          Change
          <RefreshCcw />
        </Button>
      </div>
    </div>
  );
};
