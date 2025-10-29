import { useState, useCallback } from "react";
import { Upload, X, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PhotoUploadZoneProps {
  onPhotoUpload: (file: File) => void;
}

export function PhotoUploadZone({ onPhotoUpload }: PhotoUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      processFile(file);
    }
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        processFile(file);
      }
    },
    []
  );

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
    onPhotoUpload(file);
  };

  const clearPreview = () => {
    setPreview(null);
  };

  return (
    <div className="relative">
      {!preview ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300
            ${
              isDragging
                ? "border-[#7C3AED] bg-[#F5F3FF] scale-105"
                : "border-border bg-white hover:border-[#A78BFA]"
            }
          `}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            id="file-upload"
          />
          <div className="flex flex-col items-center gap-4">
            <div className="bg-[#E0CFFC] rounded-full p-6">
              <Camera className="w-10 h-10 text-[#7C3AED]" />
            </div>

            <div className="text-center space-y-2">
              <h3>Snap or Upload a Photo</h3>
              <p className="text-muted-foreground">
                Drag and drop or click to select a photo of the issue
              </p>
            </div>

            <Button className="mt-2 bg-[#7C3AED] hover:bg-[#6D28D9]">
              <Upload className="w-4 h-4 mr-2" />
              Choose Photo
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden bg-card border border-border">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-64 object-cover"
          />
          <Button
            onClick={clearPreview}
            variant="destructive"
            size="icon"
            className="absolute top-3 right-3 rounded-full"
          >
            <X className="w-4 h-4" />
          </Button>
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-white">Photo ready for submission</p>
          </div>
        </div>
      )}
    </div>
  );
}
