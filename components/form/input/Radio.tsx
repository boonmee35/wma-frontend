"use client";

import React from "react";
import { useController, Control } from "react-hook-form";

interface RadioOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  control: Control<any>;
  options: RadioOption[];
  label?: string;
  row?: boolean;
  error?: boolean;
  errorMessage?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
}

const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  control,
  options,
  label,
  row = false,
  disabled = false,
  error = false,
  errorMessage,
  className = "",
  required = false,
}) => {
  const {
    field: { value, onChange, ref },
  } = useController({
    name,
    control,
    rules: { required: required ? "กรุณาเลือกข้อมูล" : false },
  });

  return (
    <div className={`w-full space-y-2 ${className}`}>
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

      {/* Options */}
      <div
        className={`flex flex-wrap gap-4 ${
          row ? "flex-row items-center" : "flex-col"
        }`}
      >
        {options.map((option, index) => {
          const isChecked = String(value ?? "") === String(option.value);
          const isOptionDisabled = disabled || option.disabled;

          return (
            <label
              key={option.value}
              className={`group relative flex items-center gap-3 cursor-pointer select-none
                ${isOptionDisabled ? "cursor-not-allowed" : ""}
              `}
            >
              <input
                type="radio"
                value={option.value}
                checked={isChecked}
                onChange={() => onChange(option.value)}
                disabled={isOptionDisabled}
                ref={index === 0 ? ref : undefined}
                className="sr-only peer"
              />

              {/* Custom Radio Circle */}
              <div
                className={`
                relative flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-200
                
                ${
                  /* Logic การเลือกสี */
                  isChecked
                    ? isOptionDisabled
                      ? "border-gray-500 bg-gray-500" // [แก้ไข] ปรับให้เข้มจัด (เกือบดำ)
                      : "border-[#003B71] bg-[#003B71]"
                    : isOptionDisabled
                    ? "bg-gray-200 border-gray-300"
                    : "border-gray-300 bg-white hover:border-[#003B71]"
                }
              `}
              >
                {/* Inner White Dot */}
                <span
                  className={`
                  h-2 w-2 rounded-full bg-white transition-transform duration-200
                  ${isChecked ? "scale-100" : "scale-0"}
                `}
                ></span>
              </div>

              {/* Label Text */}
              <span
                className={`text-sm transition-colors ${
                  isOptionDisabled
                    ? isChecked
                      ? "text-gray-500 font-bold" // [แก้ไข] ปรับสีตัวอักษรให้ดำและหนาขึ้น
                      : "text-gray-400"
                    : isChecked
                    ? "text-[#003B71] font-medium"
                    : "text-gray-700 font-medium"
                }`}
              >
                {option.label}
              </span>
            </label>
          );
        })}
      </div>

      {/* Error Message */}
      {errorMessage && (
        <p className="text-xs mt-1 text-red-500 font-medium">{errorMessage}</p>
      )}
    </div>
  );
};

export default RadioGroup;
