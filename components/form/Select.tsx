"use client";

import React, { useState, useRef, useEffect, KeyboardEvent } from "react";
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
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  required?: boolean;
  onChange?: (e: any) => void;
}

const Select: React.FC<SelectProps> = ({
  name,
  control,
  options,
  label,
  placeholder = "เลือก...",
  className = "",
  disabled = false,
  error = false,
  errorMessage,
  hint,
  required = false,
  onChange: externalOnChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  // เก็บ Index ของรายการที่กำลัง Highligh (สีฟ้าๆ)
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null); // เอาไว้คุม Scroll

  const {
    field: { value, onChange, onBlur },
  } = useController({
    name,
    control,
    defaultValue: "",
    rules: { required: required ? "กรุณาเลือกข้อมูลนี้" : false },
  });

  // 1. Sync Highlight Index เมื่อเปิด Dropdown หรือค่าเปลี่ยน
  useEffect(() => {
    if (isOpen) {
      const index = options.findIndex((opt) => opt.value === value);
      setHighlightedIndex(index >= 0 ? index : 0);
    }
  }, [isOpen, value, options]);

  // 2. ปิดเมื่อคลิกข้างนอก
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

  // 3. Auto Scroll เมื่อเลื่อนด้วย Keyboard
  useEffect(() => {
    if (isOpen && listRef.current && highlightedIndex >= 0) {
      const optionElement = listRef.current.children[
        highlightedIndex
      ] as HTMLElement;
      if (optionElement) {
        const listTop = listRef.current.scrollTop;
        const listBottom = listTop + listRef.current.clientHeight;
        const elemTop = optionElement.offsetTop;
        const elemBottom = elemTop + optionElement.clientHeight;

        // ถ้าตัวที่เลือกอยู่สูงกว่ากรอบ -> เลื่อนขึ้น
        if (elemTop < listTop) {
          listRef.current.scrollTop = elemTop;
        }
        // ถ้าตัวที่เลือกอยู่ต่ำกว่ากรอบ -> เลื่อนลง
        else if (elemBottom > listBottom) {
          listRef.current.scrollTop = elemBottom - listRef.current.clientHeight;
        }
      }
    }
  }, [highlightedIndex, isOpen]);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleSelect = (optionValue: string | number | undefined) => {
    onChange(optionValue);
    if (externalOnChange) {
      externalOnChange({ target: { value: optionValue } });
    }
    setIsOpen(false);
  };

  // --- 4. Logic Keyboard Navigation ---
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (e.key) {
      case "Enter":
        e.preventDefault(); // กัน Submit Form
        if (isOpen) {
          if (highlightedIndex >= 0 && highlightedIndex < options.length) {
            handleSelect(options[highlightedIndex].value);
          }
        } else {
          setIsOpen(true);
        }
        break;
      case "ArrowDown":
        e.preventDefault(); // กันหน้าเว็บเลื่อน
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) => (prev + 1) % options.length);
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          // สูตรวนลูปกลับไปล่างสุดถ้ากดขึ้นตอนอยู่บนสุด
          setHighlightedIndex(
            (prev) => (prev - 1 + options.length) % options.length
          );
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
      case "Tab":
        setIsOpen(false);
        break;
    }
  };

  // --- Styling ---
  let buttonClasses = `
    relative flex items-center justify-between w-full h-11 rounded-lg border px-3 py-2 text-sm text-left transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-0
    ${className}
  `;

  if (disabled) {
    buttonClasses += ` bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed`;
  } else if (error) {
    buttonClasses += ` bg-red-50 text-gray-900 border-red-300 focus:border-red-500 focus:ring-red-200`;
  } else {
    buttonClasses += ` bg-white text-gray-900 border-gray-300 focus:border-[#003B71] focus:ring-[#003B71]/20 hover:border-gray-400`;
  }

  return (
    <div className="w-full space-y-1.5" ref={dropdownRef}>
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

      <div className="relative">
        {/* Select Trigger Button */}
        <button
          type="button"
          className={buttonClasses}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown} // Bind KeyDown Event
          onBlur={onBlur}
          disabled={disabled}
        >
          <span
            className={`block truncate ${
              !selectedOption ? "text-gray-400" : ""
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          <FiChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && !disabled && (
          <div
            ref={listRef}
            className="absolute top-full left-0 mt-1 z-50 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100"
          >
            {options.length > 0 ? (
              options.map((option, index) => {
                // เช็คสถานะ Highligh
                const isHighlighted = highlightedIndex === index;
                const isSelected = value === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    // Mouse Enter: อัปเดต highlight เพื่อให้เมาส์กับคีย์บอร์ดทำงานร่วมกันได้
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors border-b border-gray-50 last:border-none
                      ${
                        isHighlighted
                          ? "bg-blue-50 text-[#003B71]"
                          : "text-gray-700"
                      }
                      ${
                        isSelected
                          ? "font-semibold bg-blue-100/50"
                          : "font-medium"
                      }
                    `}
                    onClick={() => handleSelect(option.value)}
                  >
                    {option.label}
                  </button>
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

export default Select;
