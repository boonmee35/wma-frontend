"use client";
import { useEffect, useRef } from "react";
import { useController, Control } from "react-hook-form";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import { Thai } from "flatpickr/dist/l10n/th.js";
import Label from "./Label";
import { CalenderIcon } from "../../icons";

type PropsType = {
  name: string;
  control: Control<any>;
  id: string;
  mode?: "single" | "multiple" | "range" | "time";
  defaultDate?: flatpickr.Options.DateOption;
  label?: string;
  placeholder?: string;
  rules?: object;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
};

export default function DatePicker({
  name,
  control,
  id,
  mode = "single",
  defaultDate,
  label,
  placeholder,
  rules,
  disabled = false,
  error,
  errorMessage,
}: PropsType) {
  const {
    field: { value, onChange, ref },
  } = useController({
    name,
    control,
    rules,
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const fpInstance = useRef<flatpickr.Instance | null>(null);

  useEffect(() => {
    if (!inputRef.current) return;
    if (fpInstance.current) {
      fpInstance.current.destroy();
    }
    // ✅ สร้าง Flatpickr instance
    const fp = flatpickr(inputRef.current, {
      locale: Thai,
      mode,
      static: true,
      monthSelectorType: "static",
      disableMobile: true,
      dateFormat: "Y-m-d",
      altInput: true,
      altFormat: "j F Y",
      altInputClass: inputClasses,
      defaultDate: value || defaultDate,
      onChange: (selectedDates) => {
        if (selectedDates.length > 0) {
          const d = selectedDates[0];
          const year = d.getFullYear();
          const month = String(d.getMonth() + 1).padStart(2, "0");
          const day = String(d.getDate()).padStart(2, "0");
          const isoDate = `${year}-${month}-${day}`;
          onChange(isoDate);
        } else {
          onChange("");
        }
      },
    });

    fpInstance.current = fp;

    return () => {
      fp.destroy();
    };
  }, [mode, onChange, defaultDate, disabled, error, value]);

  // ✅ อัปเดตเมื่อค่าภายนอก (setValue/reset) เปลี่ยน
  useEffect(() => {
    if (fpInstance.current && value) {
      fpInstance.current.setDate(value, false);
    }
  }, [value]);

  // ✅ อัปเดต disabled state ของ altInput
  useEffect(() => {
    const altInput = document.querySelector(
      `input[data-input][id*="${id}"]`
    ) as HTMLInputElement;
    if (altInput) {
      altInput.disabled = disabled;
    }
  }, [disabled, id]);
  let inputClasses = `h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 `;

  if (disabled) {
    inputClasses += ` text-gray-500 border-gray-300 bg-gray-100 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`;
  } else if (error) {
    inputClasses += ` text-error-800 border-error-500 focus:ring-3 focus:ring-error-500/10  dark:text-error-400 dark:border-error-500`;
  } else {
    inputClasses += ` bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800`;
  }

  return (
    <div className="w-full">
      <div className="relative flex items-center">
        {label && <Label htmlFor={id}>{label}</Label>}

        {/* input จริง (hidden) */}
        <input
          id={id}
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
          placeholder={placeholder || "เลือกวันที่"}
          disabled={disabled}
          hidden
        />

        <div className="absolute right-4 top-1/2 -translate-y-[45%] flex items-center cursor-pointer">
          <CalenderIcon className="size-6" />
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs text-error-500">{errorMessage}</p>}
    </div>
  );
}
