"use client";

import React from "react";
import { useController, Control } from "react-hook-form";

interface SwitchProps {
  name: string;
  control: Control<any>;
  label?: string;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}

const Switch: React.FC<SwitchProps> = ({
  name,
  control,
  label,
  disabled = false,
  onChange: externalOnChange,
}) => {
  const {
    field: { value, onChange },
  } = useController({
    name,
    control,
    defaultValue: false,
  });

  const handleToggle = () => {
    if (disabled) return;
    const newValue = !value;
    onChange(newValue);
    if (externalOnChange) externalOnChange(newValue);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={handleToggle}
        disabled={disabled}
        className={`
          relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#003B71] focus:ring-offset-2
          ${
            value
              ? disabled
                ? "bg-[#003B71]/50"
                : "bg-[#003B71]"
              : disabled
              ? "bg-gray-200"
              : "bg-gray-300"
          }
          ${disabled ? "cursor-not-allowed" : ""}
        `}
      >
        <span
          className={`
            pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
            ${value ? "translate-x-5" : "translate-x-0"}
          `}
        />
      </button>

      {label && (
        <span
          className={`text-sm font-medium cursor-pointer select-none ${
            disabled ? "text-gray-400 cursor-not-allowed" : "text-gray-700"
          }`}
          onClick={handleToggle}
        >
          {label}
        </span>
      )}
    </div>
  );
};

export default Switch;
