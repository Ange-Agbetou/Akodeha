import { ImagePlus } from "lucide-react";
import { useEffect, useState } from "react";

type ImageUploadFieldProps = {
  label: string;
  value: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  required?: boolean;
};

export function ImageUploadField({ label, value, file, onFileChange, required = false }: ImageUploadFieldProps) {
  const [previewUrl, setPreviewUrl] = useState(value);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(value);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [file, value]);

  return (
    <div>
      <label className="mb-2 block font-semibold text-white">{label}</label>
      <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/25 bg-white/10 p-4 text-center text-white transition-colors hover:border-liturgy-gold hover:bg-white/15">
        {previewUrl ? (
          <img src={previewUrl} alt="" className="mb-4 h-40 w-full rounded-lg object-cover" />
        ) : (
          <ImagePlus className="mb-3 h-10 w-10 text-liturgy-gold" />
        )}
        <span className="text-sm font-semibold">{file ? file.name : "Choisir une image"}</span>
        <span className="mt-1 text-xs text-white/60">JPG, PNG, WebP ou GIF</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          required={required && !value}
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
          className="sr-only"
        />
      </label>
    </div>
  );
}
