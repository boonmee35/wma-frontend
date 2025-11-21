"use client";
import { useEffect, useRef } from "react";
import { useController, Control } from "react-hook-form";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import { Thai } from "flatpickr/dist/l10n/th.js";
import { Calendar as CalendarIcon } from "lucide-react";

type PropsType = {
  name: string;
  control: Control<any>;
  id?: string;
  mode?: "single" | "multiple" | "range" | "time";
  defaultDate?: string | Date;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  required?: boolean;
};

export default function DatePicker({
  name,
  control,
  id,
  mode = "single",
  defaultDate,
  label,
  placeholder,
  disabled = false,
  error,
  errorMessage,
  required = false,
}: PropsType) {
  const {
    field: { value, onChange, ref },
  } = useController({
    name,
    control,
    defaultValue: defaultDate || "",
    rules: { required: required ? "กรุณาระบุวันที่" : false },
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const fpInstance = useRef<flatpickr.Instance | null>(null);
  const uniqueId = id || name;

  // --- Styles ---
  // เพิ่ม !w-full เพื่อบังคับความกว้างให้เต็มพื้นที่แน่นอน (ชนะ CSS ของ flatpickr)
  let inputClasses = `
    flex items-center !w-full h-11 rounded-lg border px-3 py-2 text-sm transition-all duration-200
    placeholder:text-gray-400 bg-white
    focus:outline-none focus:ring-2 focus:ring-offset-0
  `;

  if (disabled) {
    inputClasses += ` bg-gray-100 text-gray-500 border-gray-200 cursor-not-allowed`;
  } else if (error) {
    inputClasses += ` border-red-300 bg-red-50 text-red-900 focus:border-red-500 focus:ring-red-200`;
  } else {
    inputClasses += ` border-gray-300 text-gray-900 focus:border-[#003B71] focus:ring-[#003B71]/20 hover:border-gray-400`;
  }

  // ฟังก์ชันเปิดปฏิทินเมื่อกด Icon
  const openCalendar = () => {
    if (!disabled && fpInstance.current) {
      fpInstance.current.open();
    }
  };

  useEffect(() => {
    if (!inputRef.current) return;

    if (fpInstance.current) {
      fpInstance.current.destroy();
    }

    const fp = flatpickr(inputRef.current, {
      locale: Thai,
      mode,
      // เอา static: true ออกเพื่อให้เป็น Popup ลอยเหนือ Element อื่น (แก้ปัญหา Layout เพี้ยน)
      disableMobile: true,
      dateFormat: "Y-m-d",
      altInput: true,
      altFormat: "j F Y",
      // ส่ง class ไปให้ altInput พร้อม padding-right เผื่อที่ให้ icon
      altInputClass: `${inputClasses} pr-10`,
      defaultDate: value || defaultDate,
      allowInput: true,
      onChange: (selectedDates) => {
        if (selectedDates.length > 0) {
          const d = selectedDates[0];
          const year = d.getFullYear();
          const month = String(d.getMonth() + 1).padStart(2, "0");
          const day = String(d.getDate()).padStart(2, "0");
          onChange(`${year}-${month}-${day}`);
        } else {
          onChange("");
        }
      },
    });

    fpInstance.current = fp;

    return () => {
      fp.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, disabled, error]);

  // Sync Value
  useEffect(() => {
    if (fpInstance.current) {
      fpInstance.current.setDate(value ?? "", false);
    }
  }, [value]);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={uniqueId}
          className={`block text-sm font-semibold tracking-wide ${
            error ? "text-red-600" : "text-gray-700"
          }`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative w-full group">
        {/* Hidden Input (เก็บค่าจริง) */}
        <input
          id={uniqueId}
          ref={(el) => {
            inputRef.current = el;
            if (ref) {
              if (typeof ref === "function") ref(el);
              else
                (
                  ref as React.MutableRefObject<HTMLInputElement | null>
                ).current = el;
            }
          }}
          name={name}
          placeholder={placeholder || "วว/ดด/ปปปป"}
          disabled={disabled}
          className="hidden"
        />

        {/* Icon Overlay: เพิ่ม z-10 เพื่อให้มั่นใจว่าอยู่เหนือ Input และกดได้ */}
        <div
          className={`absolute right-3 top-1/2 -translate-y-1/2 z-10 transition-colors
            ${
              disabled
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-400 cursor-pointer hover:text-[#003B71]"
            }
          `}
          onClick={openCalendar}
        >
          <CalendarIcon size={18} />
        </div>
      </div>

      {(errorMessage || (error && !errorMessage)) && (
        <p className="text-xs mt-1 text-red-500 font-medium">
          {errorMessage || "ข้อมูลวันที่ไม่ถูกต้อง"}
        </p>
      )}
    </div>
  );
}
