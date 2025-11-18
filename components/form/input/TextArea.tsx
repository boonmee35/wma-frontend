"use client";

import React, { useState, useEffect } from "react";
import { useController, Control } from "react-hook-form";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;                // 👈 ชื่อฟิลด์
  control: Control<any>;       // 👈 react-hook-form control
  error?: boolean;             // error state
  errorMessage?: string;       // ข้อความ error
  hint?: string;               // hint text
  className?: string;
}

const TextArea: React.FC<TextareaProps> = ({
  name,
  control,
  rows = 3,
  placeholder = "Enter your message",
  error,
  errorMessage,
  hint,
  className = "",
  disabled,
  ...rest
}) => {
  const {
    field: { value, onChange, onBlur, ref },
  } = useController({ name, control });

  const [displayValue, setDisplayValue] = useState<string>("");

  useEffect(() => {
    setDisplayValue(value ?? "");
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDisplayValue(e.target.value);
    onChange(e.target.value);
  };

  let textareaClasses = `w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs focus:outline-hidden ${className}`;

  if (disabled) {
    textareaClasses += ` bg-gray-100 opacity-50 text-gray-800 border-gray-300 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`;
  } else if (error) {
    textareaClasses += ` bg-transparent text-error-800 border-error-500 focus:ring-3 focus:ring-error-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-error-800`;
  } else {
    textareaClasses += ` bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800`;
  }

  return (
    <div className="relative">
      <textarea
        ref={ref}
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={displayValue}
        onChange={handleChange}
        onBlur={onBlur}
        disabled={disabled}
        className={textareaClasses}
        {...rest}
      />
      {errorMessage ? (
        <p className="mt-2 text-sm text-error-500">{errorMessage}</p>
      ) : hint ? (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{hint}</p>
      ) : null}
    </div>
  );
};

export default TextArea;
