"use client";

import React from "react";
import { useController, Control } from "react-hook-form";

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  name: string;
  control: Control<any>;
  options: RadioOption[];
  error?: boolean;
  errorMessage?: string;
  className?: string;
  disabled?: boolean;
}

const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  control,
  options,
  disabled = false,
  error = false,
  errorMessage,
  className = "",
}) => {
  const {
    field: { value, onChange, ref },
  } = useController({
    name,
    control,
  });

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {options.map((option, index) => {
        const isChecked = String(value || '').trim() === String(option.value || '').trim();

        return (
          <label
            key={option.value}
            className={`relative flex items-center gap-3 text-sm font-medium
              ${disabled
                ? "cursor-not-allowed text-gray-400 dark:text-gray-600"
                : "cursor-pointer"
              }
              ${error ? "text-error-600" : "text-gray-700 dark:text-gray-400"}
            `}
          >
            <input
              type="radio"
              value={option.value}
              checked={isChecked}
              onChange={() => onChange(option.value)}
              disabled={disabled}
              ref={index === 0 ? ref : undefined} // Apply ref only to the first element
              className="sr-only"
            />
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full border-[1.25px] 
                ${disabled && isChecked
                  ? "bg-gray-500 border-gray-500" // Dark gray when checked and disabled
                  : isChecked
                    ? "border-blue-600 bg-blue-600" // Blue when checked and not disabled
                    : disabled
                      ? "bg-gray-200 border-gray-400 dark:bg-gray-800 dark:border-gray-700" // Default disabled style when not checked
                      : "border-gray-300 dark:border-gray-700" // Default style when not checked and not disabled
                }
              `}
            >
              <span className={`h-2 w-2 rounded-full ${isChecked ? (disabled ? 'bg-gray-300' : 'bg-white') : ''} ${isChecked ? 'block' : 'hidden'}`}></span>
            </span>
            {option.label}
          </label>
        );
      })}

      {errorMessage && (
        <p className="mt-1 text-xs text-error-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default RadioGroup;
