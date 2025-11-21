"use client";

import React, {
  useState,
  useRef,
  useEffect,
  useMemo,
  KeyboardEvent,
} from "react";
import { useController, Control } from "react-hook-form";
import { ChevronsUpDown, Check, X } from "lucide-react";

interface Option {
  value: string | number;
  label: string;
}

interface AutocompleteProps {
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
  onChange?: (val: any) => void;
}

const Autocomplete: React.FC<AutocompleteProps> = ({
  name,
  control,
  options,
  label,
  placeholder = "ค้นหา...",
  className = "",
  disabled = false,
  error = false,
  errorMessage,
  hint,
  required = false,
  onChange: externalOnChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const {
    field: { value, onChange },
  } = useController({
    name,
    control,
    rules: { required: required ? "กรุณาเลือกข้อมูล" : false },
  });

  // Sync query text with selected value
  useEffect(() => {
    if (value) {
      const selected = options.find((opt) => opt.value === value);
      if (selected) {
        setQuery(selected.label);
      }
    } else {
      // ถ้าค่า value ว่าง และไม่ได้เปิด dropdown อยู่ ให้เคลียร์ query
      // (เช็ค !isOpen เพื่อป้องกันการเคลียร์ตอนกำลังพิมพ์หา)
      if (!isOpen) {
        // แต่ถ้า value ว่างจริงๆ (เช่น กด clear) ต้องเคลียร์ text ออก
        const selected = options.find((opt) => opt.value === value);
        if (!selected) setQuery("");
      }
    }
  }, [value, options]); // เอา isOpen ออกจาก dependency เพื่อไม่ให้ re-run บ่อยเกิน

  const filteredOptions = useMemo(() => {
    return query === ""
      ? options
      : options.filter((opt) =>
          opt.label.toLowerCase().includes(query.toLowerCase())
        );
  }, [query, options]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [filteredOptions]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        // เมื่อคลิกข้างนอก คืนค่า Text ให้ตรงกับ Value ปัจจุบัน
        const selected = options.find((opt) => opt.value === value);
        setQuery(selected ? selected.label : "");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value, options]);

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

        if (elemTop < listTop) {
          listRef.current.scrollTop = elemTop;
        } else if (elemBottom > listBottom) {
          listRef.current.scrollTop = elemBottom - listRef.current.clientHeight;
        }
      }
    }
  }, [highlightedIndex, isOpen]);

  const handleSelect = (option: Option) => {
    onChange(option.value);
    setQuery(option.label);
    setIsOpen(false);
    if (externalOnChange) externalOnChange(option.value);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
    setQuery("");
    setIsOpen(false);
    if (externalOnChange) externalOnChange("");
  };

  // --- Input Change Handler (จุดที่แก้ไข) ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setQuery(newValue);

    if (!isOpen) setIsOpen(true);

    // ✅ ถ้าลบข้อความจนหมด ให้เคลียร์ค่า Value ทิ้งด้วย
    if (newValue === "") {
      onChange("");
      if (externalOnChange) externalOnChange("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) => (prev + 1) % filteredOptions.length);
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) =>
            prev - 1 < 0 ? filteredOptions.length - 1 : prev - 1
          );
        }
        break;
      case "Enter":
        e.preventDefault();
        if (isOpen && filteredOptions.length > 0) {
          handleSelect(filteredOptions[highlightedIndex]);
        } else {
          setIsOpen(true);
        }
        break;
      case "Escape":
        setIsOpen(false);
        const selected = options.find((opt) => opt.value === value);
        setQuery(selected ? selected.label : "");
        break;
      case "Tab":
        setIsOpen(false);
        break;
    }
  };

  let inputWrapperClass = `
    relative flex items-center w-full h-11 rounded-lg border bg-white transition-all duration-200
    focus-within:ring-2 focus-within:ring-offset-0
  `;

  if (disabled) {
    inputWrapperClass += ` bg-gray-100 border-gray-200 cursor-not-allowed`;
  } else if (error) {
    inputWrapperClass += ` border-red-300 focus-within:border-red-500 focus-within:ring-red-200`;
  } else {
    inputWrapperClass += ` border-gray-300 focus-within:border-[#003B71] focus-within:ring-[#003B71]/20`;
  }

  return (
    <div className={`w-full space-y-1.5 ${className}`} ref={containerRef}>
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
        <div className={inputWrapperClass}>
          <input
            type="text"
            className={`w-full h-full bg-transparent px-3 py-2 text-sm outline-none placeholder:text-gray-400 ${
              disabled ? "cursor-not-allowed text-gray-500" : "text-gray-900"
            }`}
            placeholder={placeholder}
            value={query}
            onChange={handleInputChange} // ใช้ Handler ตัวใหม่
            onKeyDown={handleKeyDown}
            onClick={() => !disabled && setIsOpen(true)}
            disabled={disabled}
          />

          <div className="flex items-center pr-2 gap-1">
            {/* แสดงปุ่ม Clear ก็ต่อเมื่อมีค่า (value) หรือมี text (query) */}
            {(value || query) && !disabled && (
              <button
                type="button"
                onClick={handleClear}
                className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer p-1"
              >
                <X size={14} />
              </button>
            )}
            <ChevronsUpDown
              size={16}
              className="text-gray-400 pointer-events-none"
            />
          </div>
        </div>

        {isOpen && !disabled && (
          <div
            ref={listRef}
            className="absolute top-full left-0 mt-1 z-50 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100"
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => {
                const isHighlighted = index === highlightedIndex;
                const isSelected = value === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors border-b border-gray-50 last:border-none flex items-center justify-between
                      ${
                        isHighlighted
                          ? "bg-blue-50 text-[#003B71]"
                          : "text-gray-700"
                      }
                      ${isSelected ? "font-medium bg-blue-100/50" : ""}
                    `}
                    onClick={() => handleSelect(option)}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && (
                      <Check
                        size={14}
                        className="text-[#003B71] shrink-0 ml-2"
                      />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="px-4 py-3 text-sm text-gray-400 text-center">
                ไม่พบข้อมูล "{query}"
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

export default Autocomplete;
