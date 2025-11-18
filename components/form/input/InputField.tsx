"use client";

import React, { useState, useEffect, ReactNode } from "react";
import { useController, Control } from "react-hook-form";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  control: Control<any>;
  success?: boolean;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  decimalPlaces?: number;
  formatOnBlur?: boolean;
  disabled?: boolean;
  rightIcon?: ReactNode;
}

const Input: React.FC<InputProps> = ({
  name,
  control,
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
  ...rest
}) => {
  const {
    field: { value, onChange, onBlur, ref },
  } = useController({ name, control });
  let inputClasses = `h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 ${className}`;

  // Add styles for the different states
  if (disabled) {
    inputClasses += ` text-gray-500 border-gray-300 bg-gray-100 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`;
  } else if (error) {
    inputClasses += ` text-error-800 border-error-500 focus:ring-3 focus:ring-error-500/10  dark:text-error-400 dark:border-error-500`;
  } else if (success) {
    inputClasses += ` text-success-500 border-success-400 focus:ring-success-500/10 focus:border-success-300  dark:text-success-400 dark:border-success-500`;
  } else {
    inputClasses += ` bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800`;
  }
  const [displayValue, setDisplayValue] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false); // ✅ เช็คว่ากำลัง focus อยู่หรือเปล่า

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

  // ✅ sync ค่า value จาก form -> displayValue (แต่ไม่ทำตอน focus)
  useEffect(() => {
    if (isFocused) return; // ✅ ถ้ากำลัง focus อยู่ ไม่ต้อง format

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
    setIsFocused(true); // ✅ บอกว่ากำลัง focus
    if (type === "number" && formatOnBlur) {
      const rawValue = removeCommas(e.target.value);
      // ✅ แสดงค่าดิบที่มีทศนิยม (ไม่ตัดทิ้ง)
      setDisplayValue(rawValue);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false); // ✅ บอกว่าออกจาก focus แล้ว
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

  return (
    <div className="w-full">
      <div className="relative flex items-center">
        <input
          {...rest}
          type={type === "number" ? "text" : type}
          name={name}
          disabled={disabled}
          ref={ref}
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={`${inputClasses} ${rightIcon ? "pr-10" : ""}`} // ✅ เผื่อพื้นที่ด้านขวา
        />
        {rightIcon && (
          <div className="absolute right-4 top-1/2 -translate-y-[45%] flex items-center cursor-pointer">
            {rightIcon}
          </div>
        )}
      </div>

      {errorMessage ? (
        <p className="mt-1.5 text-xs text-error-500">{errorMessage}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-gray-500">{hint}</p>
      ) : null}
    </div>
  );
};

export default Input;
