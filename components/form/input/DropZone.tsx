"use client";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useController, Control } from "react-hook-form";

interface DropzoneInputProps {
  name: string;
  control: Control<any>;
  rules?: object;
  disabled?: boolean;
  multiple?: boolean;
  accept?: string;
  maxWidth?: number;
  onOldFilesChange?: (files: { path: string; name: string }[]) => void;
  /** ✅ ไฟล์จาก API เช่น { path, name }[] */
  imagePath?: { path: string; name: string }[];
}

const DropzoneInput: React.FC<DropzoneInputProps> = ({
  name,
  control,
  rules,
  disabled = false,
  multiple = true,
  accept = ".png,.jpg,.jpeg,.pdf,.doc,.docx",
  maxWidth = 800,
  onOldFilesChange,
  imagePath,
}) => {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
    defaultValue: [] as File[],
  });

  const [apiFiles, setApiFiles] = useState<{ path: string; name: string }[]>(
    []
  );
  const [files, setFiles] = useState<File[]>([]);
  const baseUrl = `/api/uploads/`;

  /** ✅ โหลดไฟล์จาก API */
  useEffect(() => {
    if (Array.isArray(imagePath)) {
      setApiFiles(imagePath);
      onOldFilesChange?.(imagePath);
    } else {
      setApiFiles([]);
      onOldFilesChange?.([]);
    }
  }, [imagePath]);

  useEffect(() => {
    onOldFilesChange?.(apiFiles);
  }, [apiFiles]);

  /** ✅ ฟังก์ชันย่อขนาดรูป */
  const resizeImage = (file: File, maxWidth: number): Promise<File> => {
    return new Promise((resolve) => {
      if (!file.type.startsWith("image/")) return resolve(file);

      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(maxWidth / img.width, 1);
          const width = img.width * scale;
          const height = img.height * scale;
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) return resolve(file);
          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob(
            (blob) => {
              if (blob) {
                const resized = new File([blob], file.name, {
                  type: file.type,
                  lastModified: Date.now(),
                });
                resolve(resized);
              } else {
                resolve(file);
              }
            },
            file.type,
            0.8
          );
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  /** ✅ รับไฟล์จากการ drag/drop */
  const onDrop = async (acceptedFiles: File[]) => {
    if (disabled) return;
    const resizedFiles = await Promise.all(
      acceptedFiles.map((f) => resizeImage(f, maxWidth))
    );
    const newFiles = multiple ? [...files, ...resizedFiles] : [resizedFiles[0]];
    setFiles(newFiles);
    onChange(newFiles);
  };

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onChange(updated);
  };

  const removeApiFile = (index: number) => {
    const updated = apiFiles.filter((_, i) => i !== index);
    setApiFiles(updated);
    onChange([...files, ...updated]);
  };

  const extensionToMime: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };

  const acceptedMimes: Record<string, string[]> = accept
    .split(",")
    .map((ext) => ext.replace(".", "").trim())
    .map((ext) => extensionToMime[ext])
    .filter((m): m is string => Boolean(m))
    .reduce<Record<string, string[]>>((acc, mime) => {
      acc[mime] = [];
      return acc;
    }, {});

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple,
    disabled,
    accept: acceptedMimes,
  });

  /** ✅ รวมไฟล์ทั้งหมดไว้เพื่อแสดงในกล่อง (API + ใหม่) */
  const allPreviews = [
    ...apiFiles.map((f) => ({
      name: f.name,
      src: baseUrl + f.path,
      isApi: true,
      type: f.name.split(".").pop() || "",
      size: null,
    })),
    ...files.map((f) => ({
      name: f.name,
      src: URL.createObjectURL(f),
      isApi: false,
      type: f.type,
      size: f.size,
    })),
  ];

  /** 📏 helper: แปลงขนาดไฟล์ */
  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-2">
      <div
        {...getRootProps()}
        className={`border border-dashed rounded-xl p-4 min-h-[150px] flex flex-wrap gap-4 justify-center items-start text-center transition-colors relative
        ${
          disabled
            ? "opacity-50 cursor-not-allowed bg-gray-100"
            : "cursor-pointer"
        }
        ${
          isDragActive
            ? "border-blue-500 bg-gray-100"
            : "border-gray-300 bg-gray-50"
        }
        ${error ? "border-red-500" : ""}
      `}
      >
        <input {...getInputProps()} disabled={disabled} />

        {allPreviews.length > 0 ? (
          allPreviews.map((file, idx) => {
            const isImage =
              file.type.startsWith("image/") ||
              ["png", "jpg", "jpeg", "webp"].includes(file.type.toLowerCase());

            return (
              <div
                key={idx}
                className="relative w-28 h-36 border rounded-lg overflow-hidden bg-white shadow-sm flex flex-col items-center justify-start text-xs group"
              >
                {isImage ? (
                  <a
                    href={file.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()} // ป้องกัน trigger dropzone
                  >
                    <img
                      src={file.src}
                      alt={file.name}
                      className="object-cover w-full h-24 hover:opacity-80 transition"
                    />
                  </a>
                ) : (
                  <a
                    href={file.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center w-full h-24 bg-gray-200 text-gray-600 text-sm hover:bg-gray-300 transition"
                  >
                    📄 {file.name.split(".").pop()?.toUpperCase()}
                  </a>
                )}

                <div className="flex flex-col items-center px-1 py-1 text-gray-700">
                  <div className="truncate w-full text-[10px]">{file.name}</div>
                  {file.size && (
                    <div className="text-[10px] text-gray-500">
                      {formatFileSize(file.size)}
                    </div>
                  )}
                </div>

                {!disabled && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      file.isApi
                        ? removeApiFile(idx)
                        : removeFile(idx - apiFiles.length);
                    }}
                    className="absolute top-1 right-1 bg-black/70 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                )}
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-600 py-4">
            <div className="text-3xl mb-2">📁</div>
            <p className="text-sm">
              {disabled
                ? "ไม่สามารถอัปโหลดไฟล์ได้"
                : isDragActive
                ? "ปล่อยไฟล์ที่นี่"
                : "ลาก & วางไฟล์ หรือคลิกเพื่อเลือก"}
            </p>
          </div>
        )}
      </div>

      {/* 🔹 Error message */}
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};

export default DropzoneInput;
