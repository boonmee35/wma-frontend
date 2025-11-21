"use client";

import React, { useState, useEffect } from "react";
import { useController, Control } from "react-hook-form";
import { Check } from "lucide-react";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name?: string;
  control?: Control<any>;
  label?: string;
  className?: string;
  id?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  name,
  control,
  label,
  id,
  className = "",
  disabled = false,
  checked,
  onCheckedChange,
  onChange: htmlOnChange,
  ...rest
}) => {
  const useRHF = name && control;

  const {
    field: { value: rhfValue, onChange: rhfOnChange, ref },
  } = useRHF
    ? useController({ name, control, defaultValue: false })
    : { field: { value: undefined, onChange: undefined, ref: undefined } };

  const isChecked = useRHF ? !!rhfValue : !!checked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.checked;

    if (useRHF) {
      rhfOnChange?.(newValue);
    }

    if (onCheckedChange) {
      onCheckedChange(newValue);
    }

    if (htmlOnChange) {
      htmlOnChange(e);
    }
  };

  // --- ID Generation (Without useId) ---
  // ใช้ state เพื่อสร้าง ID ฝั่ง Client เท่านั้น เพื่อแก้ปัญหา Hydration Mismatch Error
  const [uniqueId, setUniqueId] = useState(id || name || "");

  useEffect(() => {
    if (!id && !name) {
      setUniqueId(`checkbox-${Math.random().toString(36).substr(2, 9)}`);
    }
  }, [id, name]);

  return (
    <div className={`flex items-start ${className}`}>
      <div className="flex items-center h-5">
        <div className="relative">
          <input
            id={uniqueId}
            type="checkbox"
            ref={ref}
            checked={isChecked}
            disabled={disabled}
            onChange={handleChange}
            className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-gray-300 bg-white transition-all 
              checked:border-[#003B71] checked:bg-[#003B71] 
              hover:border-[#003B71] hover:shadow-sm
              focus:outline-none focus:ring-2 focus:ring-[#003B71]/20 focus:ring-offset-1
              disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-200 disabled:checked:bg-gray-400"
            {...rest}
          />

          {/* Icon: ใช้สีขาว (text-white) ตัดกับพื้นหลังน้ำเงินเข้ม */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100">
            <Check strokeWidth={3} size={14} />
          </div>
        </div>
      </div>

      {label && (
        <label
          htmlFor={uniqueId}
          className={`ml-3 text-sm font-medium select-none cursor-pointer transition-colors ${
            disabled
              ? "text-gray-500 cursor-not-allowed"
              : "text-gray-700 hover:text-gray-900"
          }`}
        >
          {label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;
