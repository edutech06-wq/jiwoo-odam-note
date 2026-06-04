"use client";

import { useRef, useState } from "react";

interface ImageUploaderProps {
  onImageSelect: (base64: string, preview: string) => void;
  preview: string | null;
}

export function ImageUploader({ onImageSelect, preview }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  function handleFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const base64 = dataUrl.split(",")[1];
      onImageSelect(base64, dataUrl);
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div
      className={`upload-area rounded-2xl p-8 text-center ${dragOver ? "drag-over" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />

      {preview ? (
        <div className="space-y-3">
          <img
            src={preview}
            alt="업로드된 문제"
            className="max-h-64 mx-auto rounded-xl shadow-md object-contain"
          />
          <p className="text-sm font-medium" style={{ color: "#0077B6" }}>
            🌊 사진을 클릭하면 바꿀 수 있어요
          </p>
        </div>
      ) : (
        <div className="space-y-4 float-anim">
          <div className="text-6xl">📸</div>
          <p className="font-semibold text-lg" style={{ color: "#0077B6" }}>
            문제 사진을 여기에 올려주세요
          </p>
          <p className="text-sm" style={{ color: "#00B4D8" }}>
            클릭하거나 드래그 &amp; 드롭
          </p>
          <div className="flex justify-center gap-2 text-xs" style={{ color: "#00B4D8" }}>
            <span>🫧 JPG</span>
            <span>🫧 PNG</span>
            <span>🫧 WEBP</span>
          </div>
        </div>
      )}
    </div>
  );
}
