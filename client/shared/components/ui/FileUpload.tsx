
"use client";

import { Upload, X } from "lucide-react";
import { useState } from "react";

interface FileUploadProps {
  onChange: (file: File | null) => void;
}

export default function FileUpload({ onChange }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0] ?? null;

      console.log("Selected file:", selectedFile);
    setFile(selectedFile);
    onChange(selectedFile);
  };

  const handleRemove = () => {
    setFile(null);
    onChange(null);
  };

  return (
    <div>
      <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-gray-300 p-6 hover:border-blue-500">
        <Upload size={28} className="mb-2 text-gray-500" />
        <span className="text-sm text-gray-600">Upload image</span>

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {file && (
        <div className="mt-3 flex items-center justify-between rounded-md border p-3">
          <span className="truncate text-sm">{file.name}</span>

          <button type="button" onClick={handleRemove}>
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
