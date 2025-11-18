"use client";

import React, { useState, useRef, useEffect } from "react";
import { useController, Control } from "react-hook-form";
import { FiChevronDown } from "react-icons/fi";

interface Option {
  value?: string | number;
  label: string;
}

interface SelectProps {
  name: string;
  control: Control<any>;
  options: Option[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  onChange?: (e: any) => void;
}

const Select: React.FC<SelectProps> = ({
  name,
  control,
  options,
  placeholder = "เลือก...",
  className = "",
  disabled = false,
  error = false,
  errorMessage,
  hint,
  onChange: externalOnChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const {
    field: { value, onChange, onBlur },
  } = useController({
    name,
    control,
    defaultValue: "",
  });

  // ปิด dropdown เมื่อคลิกข้างนอก
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleSelect = (optionValue: string | number | undefined) => {
    onChange(optionValue);
    if (externalOnChange) {
      externalOnChange({ target: { value: optionValue } });
    }
    setIsOpen(false);
  };

  let buttonClasses = `h-auto min-h-[44px] w-full rounded-lg border px-4 py-2.5 pr-10 text-sm text-left shadow-theme-xs focus:outline-hidden focus:ring-3 ${className}`;

  if (disabled) {
    buttonClasses += ` bg-gray-100 opacity-50 text-gray-800 border-gray-300 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`;
  } else if (error) {
    buttonClasses += ` bg-transparent text-error-800 border-error-500 focus:border-error-300 focus:ring-3 focus:ring-error-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-error-800`;
  } else {
    buttonClasses += ` bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800`;
  }

  return (
    <div className="w-full">
      <div className="relative flex items-center" ref={dropdownRef}>
        {/* Select Button */}
        <button
          type="button"
          className={buttonClasses}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onBlur={onBlur}
          disabled={disabled}
        >
          <span className={`block ${!selectedOption ? "text-gray-400" : ""}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          {/* ลูกศร */}
          <span className="absolute right-4 top-1/2 -translate-y-[45%] flex items-center cursor-pointer">
            <FiChevronDown
              className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""
                }`}
            />
          </span>
        </button>

        {/* Dropdown Menu */}
        {isOpen && !disabled && (
          <div className="absolute top-full z-50 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-lg max-h-60 overflow-auto">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`w-full px-4 py-2.5 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${value === option.value
                  ? "bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400"
                  : "text-gray-800 dark:text-gray-200"
                  }`}
                onClick={() => handleSelect(option.value)}
              >
                {/* Label with line break support */}
                <span className="block break-words line-clamp-3">
                  {option.label}
                </span>
              </button>
            ))}
          </div>
        )}

      </div>
      {/* Error/Hint Message */}
      {errorMessage ? (
        <p className="mt-1.5 text-xs text-error-500">{errorMessage}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-gray-500">{hint}</p>
      ) : null}
    </div>
  );
};

export default Select;
