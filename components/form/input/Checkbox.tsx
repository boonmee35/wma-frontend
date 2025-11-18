"use client";

import React from "react";
import { useController, Control } from "react-hook-form";

interface CheckboxProps {
  name?: string;
  control?: Control<any>;
  label?: string;
  className?: string;
  id?: string;
  disabled?: boolean;
  checked?: boolean;         
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  name,
  control,
  label,
  id,
  className = "",
  disabled = false,
  checked,
  onChange,
}) => {
  let isControlledExternally = checked !== undefined && onChange !== undefined;

  const {
    field: { value, onChange: rhfOnChange, ref } = {
      value: false,
      onChange: () => {},
      ref: undefined,
    },
  } = name && control
    ? useController({ name, control, defaultValue: false })
    : { field: { value: checked, onChange, ref: undefined } };

  return (
    <label
      className={`flex items-center text-lg space-x-3 group cursor-pointer ${
        disabled ? "cursor-not-allowed opacity-60" : ""
      }`}
    >
      <div className="relative w-5 h-5">
        <input
          id={id}
          type="checkbox"
          checked={!!value}
          disabled={disabled}
          onChange={(e) =>
            isControlledExternally
              ? onChange?.(e)
              : rhfOnChange?.(e)
          }
          ref={ref}
          className={`peer w-5 h-5 appearance-none cursor-pointer dark:border-gray-700 border border-gray-300 checked:border-transparent rounded-md checked:bg-brand-500 disabled:opacity-60 ${className}`}
        />
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 peer-checked:opacity-100"
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
        >
          <path
            d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
            stroke="white"
            strokeWidth="1.94437"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {label && (
        <span className="text-lg font-medium text-gray-800 dark:text-gray-200">
          {label}
        </span>
      )}
    </label>
  );
};

export default Checkbox;
