"use client";

import React, { useState, useEffect } from "react";
import { useController, Control } from "react-hook-form";
import { FileText, X, Image as ImageIcon, Trash2 } from "lucide-react";

interface FileInputProps {
  name: string;
  control: Control<any>;
  label?: string;
  required?: boolean;
  className?: string;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  maxWidth?: number;
  // Props สำหรับจัดการไฟล์เก่า
  imagePath?: { path: string; name: string }[];
  onOldFilesChange?: (files: { path: string; name: string }[]) => void;
  // Props สำหรับ Reset (Optional)
  onResetRef?: (resetFn: () => void) => void;
}

const FileInput: React.FC<FileInputProps> = ({
  name,
  control,
  label,
  required,
  className = "",
  error,
  errorMessage,
  hint,
  accept = "image/*, .pdf",
  multiple = true,
  disabled = false,
  maxWidth = 800,
  onOldFilesChange,
  imagePath,
  onResetRef,
}) => {
  const {
    field: { onChange, ref },
  } = useController({
    name,
    control,
    defaultValue: [] as File[],
    rules: {
      required:
        required && (!imagePath || imagePath.length === 0)
          ? "กรุณาเลือกไฟล์"
          : false,
    },
  });

  const [files, setFiles] = useState<File[]>([]);
  const [apiFiles, setApiFiles] = useState<{ path: string; name: string }[]>(
    []
  );
  const baseUrl = `/api/uploads/`; // ปรับ Base URL ตามจริง

  // --- Reset Logic ---
  const resetNewFiles = () => {
    setFiles([]);
    onChange([]);
  };

  useEffect(() => {
    if (onResetRef) {
      onResetRef(resetNewFiles);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onResetRef]);

  // --- Sync Old Files ---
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
  const resizeImage = (file: File, targetWidth: number): Promise<File> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const scale = targetWidth / img.width;
          const width = targetWidth;
          const height = img.height * scale;

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          if (!ctx) return resolve(file);
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob(
            (blob) => {
              if (blob) {
                const resizedFile = new File([blob], file.name, {
                  type: file.type,
                  lastModified: Date.now(),
                });
                resolve(resizedFile);
              } else {
                resolve(file);
              }
            },
            file.type,
            0.9
          );
        };
        if (event.target?.result) img.src = event.target.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  // --- Handlers ---
  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);

      const resizedFiles = await Promise.all(
        selectedFiles.map((f) =>
          f.type.startsWith("image/")
            ? resizeImage(f, maxWidth)
            : Promise.resolve(f)
        )
      );

      const newFiles = multiple
        ? [...files, ...resizedFiles]
        : [resizedFiles[0]];
      setFiles(newFiles);
      onChange(newFiles);

      // Reset value input เพื่อให้เลือกไฟล์เดิมซ้ำได้ถ้าลบไปแล้ว
      e.target.value = "";
    }
  };

  const handleRemoveFile = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    onChange(updatedFiles);
  };

  const handleRemoveApiFile = (index: number) => {
    const updated = apiFiles.filter((_, i) => i !== index);
    setApiFiles(updated);
    // หมายเหตุ: การลบ ApiFile อาจต้องจัดการ Logic เพิ่มเติมตาม Requirement ว่าต้องส่ง ID ที่ลบกลับไปหลังบ้านหรือไม่
  };

  // --- Styling ---
  let inputContainerClass = `
    relative block w-full rounded-lg border bg-white text-sm transition-colors
    file:mr-4 file:py-2.5 file:px-4
    file:rounded-l-lg file:border-0
    file:text-sm file:font-semibold
    file:bg-blue-50 file:text-[#003B71]
    hover:file:bg-blue-100
    focus:outline-none focus:ring-2 focus:ring-offset-0
    disabled:opacity-60 disabled:cursor-not-allowed
  `;

  if (error) {
    inputContainerClass += ` border-red-300 text-red-900 focus:border-red-500 focus:ring-red-200`;
  } else {
    inputContainerClass += ` border-gray-300 text-gray-500 focus:border-[#003B71] focus:ring-[#003B71]/20`;
  }

  inputContainerClass += ` ${className}`;

  return (
    <div className="w-full space-y-2">
      {/* Label */}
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

      {/* File Input */}
      <input
        type="file"
        multiple={multiple}
        disabled={disabled}
        ref={ref}
        className={inputContainerClass}
        onChange={handleChange}
        accept={accept}
      />

      {/* File List Display */}
      {(apiFiles.length > 0 || files.length > 0) && (
        <div className="grid gap-2 mt-2">
          {/* 1. Old Files (API) */}
          {apiFiles.map((file, idx) => (
            <div
              key={`api-${idx}`}
              className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-md text-sm"
            >
              <a
                href={baseUrl + file.path}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-green-700 hover:underline truncate"
              >
                <ImageIcon size={16} />
                <span className="truncate">{file.name}</span>
                <span className="text-xs bg-green-200 px-1.5 py-0.5 rounded text-green-800">
                  เดิม
                </span>
              </a>
              {(!disabled || multiple) && (
                <button
                  type="button"
                  onClick={() => handleRemoveApiFile(idx)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}

          {/* 2. New Files (Upload) */}
          {files.map((file, idx) => (
            <div
              key={`new-${idx}`}
              className="flex items-center justify-between p-2 bg-gray-50 border border-gray-200 rounded-md text-sm"
            >
              <div className="flex items-center gap-2 text-gray-700 truncate">
                {file.type.startsWith("image/") ? (
                  <ImageIcon size={16} className="text-[#003B71]" />
                ) : (
                  <FileText size={16} />
                )}
                <span className="truncate">{file.name}</span>
                <span className="text-xs text-gray-400">
                  ({(file.size / 1024).toFixed(1)} KB)
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveFile(idx)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Error / Hint Message */}
      {(errorMessage || (error && !errorMessage) || hint) && (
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

export default FileInput;
