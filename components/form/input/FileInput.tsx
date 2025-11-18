"use client";

import React, { useState, useEffect } from "react";
import { useController, Control } from "react-hook-form";

interface FileInputProps {
  name: string;
  control: Control<any>;
  className?: string;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  maxWidth?: number;
  onOldFilesChange?: (files: { path: string; name: string }[]) => void;
  imagePath?: { path: string; name: string }[];
  onResetRef?: (resetFn: () => void) => void; // ✅ เพิ่ม prop นี้
}

const FileInput: React.FC<FileInputProps> = ({
  name,
  control,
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
  onResetRef, // ✅ รับ prop
}) => {
  const {
    field: { onChange, ref },
  } = useController({
    name,
    control,
    defaultValue: [] as File[],
  });

  const [files, setFiles] = useState<File[]>([]);
  const [apiFiles, setApiFiles] = useState<{ path: string; name: string }[]>(
    []
  );
  const baseUrl = `/api/uploads/`;

  // ✅ สร้างฟังก์ชันรีเซ็ต
  const resetNewFiles = () => {
    setFiles([]);
    onChange([]);
  };

  // ✅ ส่งฟังก์ชันรีเซ็ตกลับไปให้ parent
  useEffect(() => {
    if (onResetRef) {
      onResetRef(resetNewFiles);
    }
  }, [onResetRef]);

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

  const resizeImage = (file: File, targetWidth: number): Promise<File> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          // ✅ คำนวณสัดส่วนความสูงตามอัตราส่วนเดิม แต่ความกว้าง = targetWidth เสมอ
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
            0.9 // ค่าคุณภาพ (1.0 = สูงสุด)
          );
        };
        if (event.target?.result) img.src = event.target.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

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
    onChange([...files, ...updated]);
  };

  let inputClasses = `focus:border-ring-brand-300 h-11 w-full overflow-hidden rounded-lg border bg-transparent text-sm text-gray-500 shadow-theme-xs transition-colors
    file:mr-5 file:cursor-pointer file:rounded-l-lg file:border-0 file:border-r file:border-solid file:border-gray-200 file:bg-gray-50 file:py-3 file:pl-3.5 file:pr-3 file:text-sm file:text-gray-700 
    placeholder:text-gray-400 hover:file:bg-gray-100 focus:outline-hidden focus:file:ring-brand-300 
    dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:text-white/90 dark:file:border-gray-800 dark:file:bg-white/[0.03] dark:file:text-gray-400
    ${error ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}
    ${className}`;

  if (disabled) {
    inputClasses += ` bg-gray-100 border-gray-300 text-gray-500 opacity-50 cursor-not-allowed file:bg-gray-200 file:text-gray-500 file:border-gray-300 file:cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700 dark:file:bg-gray-700 dark:file:text-gray-400 dark:file:border-gray-600`;
  }

  return (
    <div className="space-y-2">
      <input
        type="file"
        multiple={multiple}
        disabled={disabled}
        ref={ref}
        className={inputClasses}
        onChange={handleChange}
        accept={accept}
      />

      {/* 🔹 รายชื่อไฟล์จาก API */}
      {apiFiles.length > 0 && (
        <ul className="list-disc pl-5 text-sm space-y-1">
          {apiFiles.map((file, idx) => (
            <li key={idx} className="flex items-center justify-between">
              <a
                href={baseUrl + file.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:underline">
                {file.name}
              </a>
              {(!disabled || multiple) && (
                <button
                  type="button"
                  onClick={() => handleRemoveApiFile(idx)}
                  className="text-red-500 hover:text-red-700 ml-2 text-xs"
                >
                  
                  ลบ
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* 🔹 รายชื่อไฟล์ที่ผู้ใช้เลือก */}
      {files.length > 0 && (
        <ul className="list-disc pl-5 text-sm space-y-1">
          {files.map((file, idx) => (
            <li key={idx} className="flex items-center justify-between">
              <a
                href={URL.createObjectURL(file)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline">
                {file.name}{" "}
                <span className="text-gray-500 text-xs">
                  ({(file.size / 1024).toFixed(1)} KB)
                </span>
              </a>
              <button
                type="button"
                onClick={() => handleRemoveFile(idx)}
                className="text-red-500 hover:text-red-700 ml-2 text-xs">
                ลบ
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* 🔹 Error / Hint */}
      {error && errorMessage && (
        <p className="text-red-500 text-xs">{errorMessage}</p>
      )}
      {!error && hint && (
        <p className="text-gray-500 text-xs dark:text-gray-400">{hint}</p>
      )}
    </div>
  );
};

export default FileInput;
