import { useRef, useState } from "react";
import { toast } from "sonner";
import { ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/db";

export function ImageUploader({
  value,
  onChange,
  label = "Rasm",
  multiple = false,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  label?: string;
  multiple?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        if (file.size > 10 * 1024 * 1024) {
          toast.error(`${file.name}: fayl 10MB dan katta`);
          continue;
        }
        urls.push(await uploadImage(file));
      }
      onChange(multiple ? [...value, ...urls] : urls.slice(0, 1));
    } catch (error) {
      toast.error("Rasm yuklanmadi", { description: (error as Error).message });
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      <div className="flex flex-wrap gap-3">
        {value.map((url) => (
          <div
            key={url}
            className="relative h-20 w-20 overflow-hidden rounded-xl border border-border"
          >
            <img src={url} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange(value.filter((item) => item !== url))}
              className="absolute right-1 top-1 rounded-full bg-background/90 p-0.5"
              aria-label="O‘chirish"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="h-20 w-20 flex-col gap-1 rounded-xl"
        >
          <ImagePlus className="h-5 w-5" />
          <span className="text-[10px]">{busy ? "..." : "Yuklash"}</span>
        </Button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        hidden
        onChange={(e) => void handleFiles(e.target.files)}
      />
    </div>
  );
}
