import React, { ButtonHTMLAttributes, ReactNode } from "react";
// ----------------------------------------------------------------------
// สำหรับ Next.js ให้ Uncomment บรรทัดนี้:
import Link from "next/link";
// ----------------------------------------------------------------------

interface ActionBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode; // ปรับเป็น optional (?)
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: ReactNode;
  href?: string;
  target?: string;
}

export default function ActionBtn({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  icon,
  className = "",
  disabled,
  href,
  target,
  type = "button",
  ...props
}: ActionBtnProps) {
  // 1. Base Styles & Config
  const baseStyles =
    "inline-flex cursor-pointer items-center justify-center rounded-lg font-medium transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 text-decoration-none";

  const variants = {
    primary:
      "bg-[#003B71] text-white hover:bg-[#002a52] focus:ring-[#003B71] shadow-sm hover:shadow-md",
    secondary:
      "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-200 shadow-sm",
    outline:
      "bg-transparent border border-[#003B71] text-[#003B71] hover:bg-[#003B71] hover:text-white focus:ring-[#003B71]",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm",
    ghost:
      "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-transparent shadow-none",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs space-x-1.5",
    md: "px-4 py-2 text-sm space-x-2",
    lg: "px-6 py-3 text-base space-x-2.5",
  };

  const combinedClassName = `
    ${baseStyles} 
    ${variants[variant]} 
    ${sizes[size]} 
    ${className}
  `;

  // 2. Content ภายในปุ่ม
  const renderContent = () => {
    // เช็คว่ามี Children จริงไหม เพื่อจัดการ Space
    const hasChildren = React.Children.count(children) > 0;

    return (
      <>
        {isLoading && (
          <svg
            // ถ้าไม่มี Text ไม่ต้องใส่ mr-2 (margin-right) เพื่อให้ Icon อยู่ตรงกลาง
            className={`animate-spin -ml-1 h-4 w-4 text-current ${
              hasChildren ? "mr-2" : ""
            }`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}

        {!isLoading && icon && (
          <span
            className={`shrink-0 flex items-center ${
              hasChildren ? "mr-2" : ""
            }`}
          >
            {icon}
          </span>
        )}

        {/* Render text เฉพาะตอนที่มีค่า */}
        {hasChildren && <span>{children}</span>}
      </>
    );
  };

  // 3. Logic การ Render

  // กรณี 3.1: เป็น Link (มี href และไม่ disabled)
  if (href && !disabled) {
    return (
      <Link href={href} className={combinedClassName} target={target}>
        {renderContent()}
      </Link>
    );
  }

  // กรณี 3.2: เป็น Button ปกติ
  return (
    <button
      type={type}
      className={combinedClassName}
      disabled={disabled || isLoading}
      {...props}
    >
      {renderContent()}
    </button>
  );
}
