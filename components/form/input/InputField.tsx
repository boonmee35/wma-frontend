"use client";

import React, { useState, useEffect, ReactNode } from "react";
import { useController, Control } from "react-hook-form";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  control: Control<any>;
  label?: string;
  success?: boolean;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  decimalPlaces?: number;
  formatOnBlur?: boolean;
  disabled?: boolean;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  // Note: 'required' มีอยู่แล้วใน React.InputHTMLAttributes แต่เราจะดึงมาใช้
}

const Input: React.FC<InputProps> = ({
  name,
  control,
  label,
  type = "text",
  className = "",
  success,
  error,
  errorMessage,
  hint,
  decimalPlaces = 2,
  formatOnBlur = true,
  disabled,
  rightIcon,
  fullWidth = true,
  required, // 1. ดึง required ออกมาใช้
  ...rest
}) => {
  const {
    field: { value, onChange, onBlur, ref },
  } = useController({ name, control });

  const [displayValue, setDisplayValue] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false);

  // --- Number Formatting Logic (เหมือนเดิม) ---
  const formatNumber = (val: string | number) => {
    if (val === null || val === undefined || val === "") return "";
    const num = typeof val === "string" ? parseFloat(val) : val;
    if (isNaN(num)) return String(val);
    return num.toLocaleString("th-TH", {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    });
  };

  const removeCommas = (val: string) => val.replace(/,/g, "");

  const shouldFormat = (val: string | number) => {
    if (val === null || val === undefined || val === "") return false;
    const num = typeof val === "string" ? parseFloat(removeCommas(val)) : val;
    return !isNaN(num);
  };

  useEffect(() => {
    if (isFocused) return;
    if (type === "number" && formatOnBlur) {
      if (shouldFormat(value)) {
        setDisplayValue(formatNumber(value));
      } else {
        setDisplayValue("");
      }
    } else {
      setDisplayValue(value ?? "");
    }
  }, [value, type, formatOnBlur, decimalPlaces, isFocused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (type === "number") {
      const rawValue = removeCommas(inputValue);
      setDisplayValue(inputValue);
      onChange(rawValue);
    } else {
      setDisplayValue(inputValue);
      onChange(inputValue);
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    if (type === "number" && formatOnBlur) {
      const rawValue = removeCommas(e.target.value);
      setDisplayValue(rawValue);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    if (type === "number" && formatOnBlur) {
      const rawValue = removeCommas(e.target.value);
      if (shouldFormat(rawValue)) {
        setDisplayValue(formatNumber(rawValue));
      } else {
        setDisplayValue("");
      }
      onChange(rawValue);
    }
    onBlur();
  };

  // --- Styling ---
  let inputClasses = `
    flex h-11 w-full rounded-lg border px-3 py-2 text-sm transition-all duration-200
    placeholder:text-gray-400 
    focus:outline-none focus:ring-2 focus:ring-offset-0
    disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500 disabled:border-gray-200
  `;

  if (error) {
    inputClasses += ` border-red-300 bg-red-50 text-red-900 focus:border-red-500 focus:ring-red-200`;
  } else if (success) {
    inputClasses += ` border-green-300 bg-green-50 text-green-900 focus:border-green-500 focus:ring-green-200`;
  } else {
    inputClasses += ` border-gray-300 bg-white text-gray-900 focus:border-[#003B71] focus:ring-[#003B71]/20`;
  }

  inputClasses += ` ${className}`;

  return (
    <div className={`${fullWidth ? "w-full" : "w-auto"} space-y-1.5`}>
      {/* Label Area */}
      {label && (
        <label
          className={`block text-sm font-semibold tracking-wide ${
            error ? "text-red-600" : "text-gray-700"
          }`}
        >
          {label}
          {/* 2. เพิ่มเงื่อนไขแสดงดอกจันสีแดง */}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input Wrapper */}
      <div className="relative">
        <input
          {...rest}
          type={type === "number" ? "text" : type}
          name={name}
          disabled={disabled}
          required={required} // 3. ส่งค่า required ไปยัง input จริงด้วย
          ref={ref}
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={`${inputClasses} ${rightIcon ? "pr-10" : ""}`}
        />

        {/* Right Icon */}
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
            {rightIcon}
          </div>
        )}
      </div>

      {/* Helper Text / Error Message */}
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

export default Input;
