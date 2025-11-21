"use client";

import React from "react";
import { useController, Control } from "react-hook-form";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  control: Control<any>;
  label?: string; // เพิ่ม Label
  rows?: number;
  placeholder?: string;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean; // เพิ่ม Required
}

const TextArea: React.FC<TextareaProps> = ({
  name,
  control,
  label,
  rows = 3,
  placeholder = "กรอกรายละเอียด...",
  error,
  errorMessage,
  hint,
  className = "",
  disabled,
  required,
  ...rest
}) => {
  const {
    field: { value, onChange, onBlur, ref },
  } = useController({
    name,
    control,
    defaultValue: "", // กำหนดค่าเริ่มต้นกัน error uncontrolled component
    rules: { required: required ? "กรุณากรอกข้อมูล" : false },
  });

  // --- Styles ---
  let textareaClasses = `
    w-full rounded-lg border px-4 py-2.5 text-sm shadow-sm transition-all duration-200
    placeholder:text-gray-400 outline-none
    focus:ring-2 focus:ring-offset-0
  `;

  if (disabled) {
    textareaClasses += ` bg-gray-100 text-gray-500 border-gray-200 cursor-not-allowed`;
  } else if (error) {
    textareaClasses += ` border-red-300 bg-red-50 text-red-900 focus:border-red-500 focus:ring-red-200`;
  } else {
    // Default Theme
    textareaClasses += ` border-gray-300 bg-white text-gray-900 focus:border-[#003B71] focus:ring-[#003B71]/20 hover:border-gray-400`;
  }

  // Merge custom class
  textareaClasses += ` ${className}`;

  return (
    <div className="w-full space-y-1.5">
      {/* Label Area */}
      {label && (
        <label
          htmlFor={name}
          className={`block text-sm font-semibold tracking-wide ${
            error ? "text-red-600" : "text-gray-700"
          }`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <textarea
          id={name}
          ref={ref}
          name={name}
          rows={rows}
          placeholder={placeholder}
          value={value} // ใช้ value จาก react-hook-form โดยตรง
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={textareaClasses}
          {...rest}
        />
      </div>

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

export default TextArea;
