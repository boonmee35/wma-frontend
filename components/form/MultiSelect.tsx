"use client";

import React, { useState, useEffect, useRef } from "react";
import { Controller, Control, FieldValues, Path } from "react-hook-form";
import { FiChevronDown, FiX } from "react-icons/fi";

interface Option {
  value: string;
  label: string;
}

interface MultiSelectProps<T extends FieldValues> {
  label?: string;
  name: Path<T>;
  placeholder?: string;
  options: Option[];
  control: Control<T>;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  required?: boolean;
}

const MultiSelect = <T extends FieldValues>({
  label,
  name,
  placeholder = "เลือก...",
  options,
  control,
  disabled = false,
  error,
  errorMessage,
  required,
}: MultiSelectProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  // Click Outside logic
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="w-full space-y-1.5" ref={wrapperRef}>
      {/* Label Area */}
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

      <Controller
        name={name}
        control={control}
        defaultValue={[] as any}
        rules={{
          required: required ? "กรุณาเลือกข้อมูลอย่างน้อย 1 รายการ" : false,
        }}
        render={({ field }) => {
          const selectedOptions: string[] = (field.value as string[]) || [];

          const handleSelect = (optionValue: string) => {
            const newSelectedOptions = selectedOptions.includes(optionValue)
              ? selectedOptions.filter((v) => v !== optionValue)
              : [...selectedOptions, optionValue];
            field.onChange(newSelectedOptions);
          };

          const removeOption = (value: string, e: React.MouseEvent) => {
            e.stopPropagation(); // Prevent toggling dropdown
            const newSelectedOptions = selectedOptions.filter(
              (v) => v !== value
            );
            field.onChange(newSelectedOptions);
          };

          const availableOptions = options; // Show all options, highlight selected

          // --- Styling ---
          let containerClasses = `
            relative min-h-[44px] w-full rounded-lg border px-2 py-1.5 text-sm text-left transition-all duration-200 cursor-pointer
            focus-within:ring-2 focus-within:ring-offset-0 bg-white
          `;

          if (disabled) {
            containerClasses += ` bg-gray-100 border-gray-200 cursor-not-allowed opacity-60`;
          } else if (error) {
            containerClasses += ` border-red-300 focus-within:border-red-500 focus-within:ring-red-200`;
          } else {
            containerClasses += ` border-gray-300 focus-within:border-[#003B71] focus-within:ring-[#003B71]/20 hover:border-gray-400`;
          }

          return (
            <div className="relative">
              {/* Trigger Area */}
              <div className={containerClasses} onClick={toggleDropdown}>
                <div className="flex flex-wrap gap-2 pr-8">
                  {selectedOptions.length > 0 ? (
                    selectedOptions.map((value) => {
                      const optionLabel =
                        options.find((o) => o.value === value)?.label || value;
                      return (
                        <span
                          key={value}
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-[#003B71] border border-blue-100"
                        >
                          {optionLabel}
                          <span
                            onClick={(e) => removeOption(value, e)}
                            className="ml-1.5 hover:text-red-500 cursor-pointer rounded-full hover:bg-blue-100 p-0.5 transition-colors"
                          >
                            <FiX size={12} />
                          </span>
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-gray-400 py-1.5 px-1">
                      {placeholder}
                    </span>
                  )}
                </div>

                {/* Arrow Icon */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <FiChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Dropdown Menu */}
              {isOpen && !disabled && (
                <div className="absolute top-full left-0 mt-1 z-50 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
                  {availableOptions.length > 0 ? (
                    availableOptions.map((option) => {
                      const isSelected = selectedOptions.includes(option.value);
                      return (
                        <div
                          key={option.value}
                          className={`flex items-center w-full px-4 py-2.5 text-sm cursor-pointer transition-colors border-b border-gray-50 last:border-none hover:bg-blue-50 
                            ${
                              isSelected
                                ? "bg-blue-50/50 text-[#003B71] font-medium"
                                : "text-gray-700"
                            }
                          `}
                          onClick={() => handleSelect(option.value)}
                        >
                          {/* Checkbox UI Simulation */}
                          <div
                            className={`w-4 h-4 mr-3 rounded border flex items-center justify-center transition-all
                            ${
                              isSelected
                                ? "bg-[#003B71] border-[#003B71]"
                                : "border-gray-300 bg-white"
                            }
                          `}
                          >
                            {isSelected && (
                              <FiChevronDown className="text-white w-3 h-3" />
                            )}{" "}
                            {/* ใช้ icon check หรืออะไรก็ได้ */}
                          </div>
                          {option.label}
                        </div>
                      );
                    })
                  ) : (
                    <div className="px-4 py-3 text-sm text-gray-400 text-center">
                      ไม่พบข้อมูล
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        }}
      />

      {/* Error Message */}
      {(errorMessage || (error && !errorMessage)) && (
        <p className="text-xs mt-1 text-red-500 font-medium">{errorMessage}</p>
      )}
    </div>
  );
};

export default MultiSelect;
