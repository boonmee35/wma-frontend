import React, { ReactNode } from "react";

interface PageContentLayoutProps {
  title: string; // หัวข้อหน้า
  actions?: ReactNode; // ปุ่ม Action ต่างๆ
  children: ReactNode; // เนื้อหาหลัก
  className?: string; // class เพิ่มเติม (เผื่อใช้ margin)
}

export default function PageContentLayout({
  title,
  actions,
  children,
  className = "",
}: PageContentLayoutProps) {
  return (
    <div
      className={`w-full bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}
    >
      {/* --- Header Section --- */}
      {/* Mobile: flex-col (แนวตั้ง) | Desktop (sm): flex-row (แนวนอน) */}
      <div className="flex flex-col gap-4 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        {/* Title Block */}
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-bold text-gray-900 sm:text-xl sm:tracking-tight">
            {title}
          </h2>
        </div>

        {/* Actions Block */}
        {/* flex-wrap ช่วยให้ปุ่มตกลงมาบรรทัดใหม่ถ้าจอเล็กเกินไป */}
        {actions && (
          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            {actions}
          </div>
        )}
      </div>

      {/* --- Content Section --- */}
      {/* Mobile: padding น้อยหน่อย (4) | Desktop: padding เยอะขึ้น (6) */}
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
