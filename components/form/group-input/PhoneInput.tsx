"use client";
import React, { useEffect, useState } from "react";
import { useController, Control } from "react-hook-form";
import { ChevronDown } from "lucide-react";

export interface CountryCode {
  code: string; // เช่น "TH", "US"
  label: string; // เช่น "+66", "+1"
  flag?: string; // (Optional) เผื่อใส่อีโมจิธงชาติ
}

interface PhoneInputProps {
  name: string;
  control: Control<any>;
  countries: CountryCode[];
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  required?: boolean;
  selectPosition?: "start" | "end";
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  name,
  control,
  countries,
  label,
  placeholder = "เบอร์โทรศัพท์...",
  disabled = false,
  error,
  errorMessage,
  hint,
  required,
  selectPosition = "start",
}) => {
  const {
    field: { value, onChange, onBlur, ref },
  } = useController({
    name,
    control,
    defaultValue: "",
    rules: { required: required ? "กรุณากรอกเบอร์โทรศัพท์" : false },
  });

  // State สำหรับ Country Select (ถ้าค่าว่าง ให้ default เป็นตัวแรก)
  const [selectedCountry, setSelectedCountry] = useState<string>(
    countries[0]?.label || ""
  );

  // ตั้งค่าเริ่มต้นหาก value ยังไม่มี prefix
  useEffect(() => {
    if (!value && countries.length > 0) {
      // ถ้ายังไม่มีค่าเลย อาจจะ set default prefix ไว้ให้ (Optional)
      // onChange(countries[0].label);
    } else if (value) {
      // พยายามหา prefix จาก value เพื่อ sync กับ dropdown
      const matched = countries.find((c) => value.startsWith(c.label));
      if (matched) setSelectedCountry(matched.label);
    }
  }, []);

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPrefix = e.target.value;
    const oldPrefix = selectedCountry;
    setSelectedCountry(newPrefix);

    // Logic: เปลี่ยน Prefix ใน Input โดยคงเบอร์ข้างหลังไว้
    let currentValue = value || "";
    if (currentValue.startsWith(oldPrefix)) {
      onChange(currentValue.replace(oldPrefix, newPrefix));
    } else {
      onChange(newPrefix + currentValue);
    }
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  // --- Styling ---
  let inputClasses = `
    h-11 w-full rounded-lg border bg-white text-sm transition-all duration-200
    placeholder:text-gray-400 
    focus:outline-none focus:ring-2 focus:ring-offset-0
    disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500
  `;

  if (error) {
    inputClasses += ` border-red-300 text-red-900 focus:border-red-500 focus:ring-red-200`;
  } else {
    inputClasses += ` border-gray-300 text-gray-900 focus:border-[#003B71] focus:ring-[#003B71]/20 hover:border-gray-400`;
  }

  // Padding เพื่อหลบ Dropdown
  if (selectPosition === "start") {
    inputClasses += " pl-[90px] pr-4";
  } else {
    inputClasses += " pl-4 pr-[90px]";
  }

  return (
    <div className="w-full space-y-1.5">
      {/* Label */}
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

      <div className="relative flex w-full">
        {/* Dropdown: Start Position */}
        {selectPosition === "start" && (
          <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center">
            <select
              value={selectedCountry}
              onChange={handleCountryChange}
              disabled={disabled}
              className={`
                h-full bg-transparent pl-3 pr-8 text-sm font-medium text-gray-600 outline-none cursor-pointer
                hover:text-[#003B71] disabled:cursor-not-allowed disabled:text-gray-400
                appearance-none
              `}
            >
              {countries.map((country) => (
                <option key={country.code} value={country.label}>
                  {country.flag} {country.code} ({country.label})
                </option>
              ))}
            </select>

            {/* Icon ลูกศร */}
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />

            {/* เส้นคั่น Vertical Divider */}
            <div className="absolute right-0 top-2 bottom-2 w-1px bg-gray-200"></div>
          </div>
        )}

        {/* Main Input */}
        <input
          ref={ref}
          type="tel"
          value={value}
          onChange={handlePhoneNumberChange}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
        />

        {/* Dropdown: End Position */}
        {selectPosition === "end" && (
          <div className="absolute right-0 top-0 bottom-0 z-10 flex items-center">
            {/* เส้นคั่น Vertical Divider */}
            <div className="absolute left-0 top-2 bottom-2 w-1px bg-gray-200"></div>

            <select
              value={selectedCountry}
              onChange={handleCountryChange}
              disabled={disabled}
              className={`
                h-full bg-transparent pl-3 pr-8 text-sm font-medium text-gray-600 outline-none cursor-pointer
                hover:text-[#003B71] disabled:cursor-not-allowed disabled:text-gray-400
                appearance-none
              `}
            >
              {countries.map((country) => (
                <option key={country.code} value={country.label}>
                  {country.code} ({country.label})
                </option>
              ))}
            </select>

            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        )}
      </div>

      {/* Error / Hint Message */}
      {(errorMessage || (error && !errorMessage) || hint) && (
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

export default PhoneInput;
