"use client";

import React from "react";
import { useController, Control } from "react-hook-form";
import { departmentOptions } from "@/data/mockDepartment";

interface DepartmentSelectProps {
  name: string;
  control: Control<any>;
  label: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export default function DepartmentSelect({
  name,
  control,
  label,
  required = false,
  disabled = false,
  className = "",
}: DepartmentSelectProps) {
  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
    rules: { required: required ? "กรุณาเลือกหน่วยงาน" : false },
  });

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="relative">
        <select
          {...field}
          disabled={disabled}
          className={`
            w-full px-3 py-2 bg-white border rounded-md shadow-sm appearance-none
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            disabled:bg-gray-100 disabled:text-gray-500
            ${error ? "border-red-500 focus:ring-red-200" : "border-gray-300"}
          `}
        >
          <option value="">-- เลือกหน่วยงาน --</option>
          
          {departmentOptions.map((group, index) => (
            <optgroup key={index} label={group.label} className="font-semibold text-gray-900 bg-gray-50">
              {group.options.map((dept) => (
                <option key={dept.value} value={dept.value} className="text-gray-700 bg-white font-normal pl-4">
                  {dept.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        
        {/* Dropdown Icon */}
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {error && <span className="text-xs text-red-500">{error.message}</span>}
    </div>
  );
}