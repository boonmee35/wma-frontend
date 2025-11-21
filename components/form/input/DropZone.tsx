"use client";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useController, Control } from "react-hook-form";
import {
  UploadCloud,
  X,
  FileText,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";

interface DropzoneInputProps {
  name: string;
  control: Control<any>;
  label?: string;
  required?: boolean;
  rules?: object;
  disabled?: boolean;
  multiple?: boolean;
  accept?: string;
  maxWidth?: number;
  onOldFilesChange?: (files: { path: string; name: string }[]) => void;
  imagePath?: { path: string; name: string }[];
  error?: boolean; // รับ prop error จากภายนอกเพิ่มเผื่อใช้แบบ Manual
  errorMessage?: string;
  hint?: string;
}

const DropzoneInput: React.FC<DropzoneInputProps> = ({
  name,
  control,
  label,
  required,
  rules,
  disabled = false,
  multiple = true,
  accept = ".png,.jpg,.jpeg,.pdf,.doc,.docx",
  maxWidth = 800,
  onOldFilesChange,
  imagePath,
  error: externalError,
  errorMessage: externalErrorMessage,
  hint,
}) => {
  const {
    field: { value, onChange },
    fieldState: { error: fieldError },
  } = useController({
    name,
    control,
    rules: {
      required:
        required && (!imagePath || imagePath.length === 0)
          ? "กรุณาอัปโหลดไฟล์"
          : false,
      ...rules,
    },
    defaultValue: [] as File[],
  });

  const error = externalError || !!fieldError;
  const errorMessage = externalErrorMessage || fieldError?.message;

  const [apiFiles, setApiFiles] = useState<{ path: string; name: string }[]>(
    []
  );
  const [files, setFiles] = useState<File[]>([]);
  const baseUrl = `/api/uploads/`;

  // --- Sync API Files ---
  useEffect(() => {
    if (Array.isArray(imagePath)) {
      setApiFiles(imagePath);
      onOldFilesChange?.(imagePath);
    } else {
      setApiFiles([]);
      onOldFilesChange?.([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagePath]);

  useEffect(() => {
    onOldFilesChange?.(apiFiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiFiles]);

  // --- Image Resize Logic ---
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
        if (event.target?.result) img.src = event.target.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  // --- Drop Logic ---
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
    // หมายเหตุ: อาจต้องเพิ่ม logic แจ้ง parent ว่าลบไฟล์ API ไปแล้ว
  };

  // --- Mime Type Config ---
  const extensionToMime: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };

  const acceptedMimes = accept
    .split(",")
    .map((ext) => ext.replace(".", "").trim())
    .map((ext) => extensionToMime[ext])
    .filter(Boolean)
    .reduce((acc, mime) => ({ ...acc, [mime]: [] }), {});

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple,
    disabled,
    accept: acceptedMimes,
  });

  // --- Data Preparation for View ---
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

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };

  return (
    <div className="w-full space-y-1.5">
      {/* Label Area */}
      {label && (
        <label
          className={`block text-sm font-semibold tracking-wide ${
            error ? "text-red-600" : "text-gray-700"
          }`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Dropzone Area */}
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-xl p-6 transition-all duration-200 ease-in-out
          flex flex-col items-center justify-center text-center cursor-pointer min-h-40
          ${
            disabled
              ? "bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed"
              : isDragActive
              ? "border-[#003B71] bg-blue-50/50 ring-4 ring-blue-100"
              : error
              ? "border-red-300 bg-red-50 hover:bg-red-100/50"
              : "border-gray-300 bg-white hover:border-[#003B71] hover:bg-gray-50"
          }
        `}
      >
        <input {...getInputProps()} disabled={disabled} />

        {allPreviews.length === 0 ? (
          // Empty State
          <div className="flex flex-col items-center gap-3 text-gray-500">
            <div
              className={`p-3 rounded-full ${
                isDragActive
                  ? "bg-blue-100 text-[#003B71]"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              <UploadCloud size={28} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-700">
                {isDragActive
                  ? "วางไฟล์ที่นี่..."
                  : "คลิกเพื่ออัปโหลด หรือลากไฟล์มาวาง"}
              </p>
              <p className="text-xs text-gray-400">
                รองรับไฟล์ {accept.replace(/,/g, ", ")} (ขนาดไม่เกิน{" "}
                {maxWidth > 1000 ? "Large" : "Standard"})
              </p>
            </div>
          </div>
        ) : (
          // Preview Grid
          <div
            className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Add Button (Small) inside grid */}
            {!disabled && multiple && (
              <div
                onClick={getRootProps().onClick}
                className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg h-32 hover:border-[#003B71] hover:bg-blue-50 cursor-pointer transition-colors"
              >
                <UploadCloud size={20} className="text-gray-400 mb-1" />
                <span className="text-xs text-gray-500">เพิ่มไฟล์</span>
              </div>
            )}

            {allPreviews.map((file, idx) => {
              const isImage =
                file.type.startsWith("image/") ||
                ["png", "jpg", "jpeg", "webp"].includes(
                  file.type.toLowerCase()
                );

              return (
                <div
                  key={idx}
                  className="group relative bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-all h-32 flex flex-col"
                >
                  {/* Image / Icon Preview */}
                  <div className="h-20 w-full bg-gray-100 flex items-center justify-center overflow-hidden relative">
                    {isImage ? (
                      <img
                        src={file.src}
                        alt={file.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <FileText className="text-gray-400 w-8 h-8" />
                    )}

                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-start justify-end p-1">
                      {!disabled && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            file.isApi
                              ? removeApiFile(idx)
                              : removeFile(idx - apiFiles.length);
                          }}
                          className="bg-white/80 hover:bg-red-500 hover:text-white text-gray-500 rounded-full p-1 transition-all opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* File Info */}
                  <div className="p-2 text-left flex-1 flex flex-col justify-center bg-white">
                    <p
                      className="text-xs font-medium text-gray-700 truncate"
                      title={file.name}
                    >
                      {file.name}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-gray-400">
                        {file.size
                          ? formatFileSize(file.size)
                          : file.isApi
                          ? "Saved"
                          : ""}
                      </span>
                      {file.isApi && (
                        <span className="text-[10px] bg-green-100 text-green-700 px-1.5 rounded">
                          เดิม
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Click to View (Hidden Link) */}
                  <a
                    href={file.src}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute inset-0 z-0"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Error / Hint */}
      {(errorMessage || hint) && (
        <p
          className={`text-xs mt-1 ${
            error ? "text-red-500 font-medium" : "text-gray-500"
          }`}
        >
          {errorMessage || hint}
        </p>
      )}
    </div>
  );
};

export default DropzoneInput;
