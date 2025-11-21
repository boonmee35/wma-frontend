"use client";
import React from "react";
import ActionButton from "@/components/buttons/ActionBtn";
// import { Save, Trash2, Plus } from 'lucide-react'; // สมมติว่าใช้ icon library

export default function ExampleUsage() {
  const handleClick = () => alert("Clicked!");

  return (
    <div className="p-10 space-y-6 bg-gray-50 min-h-screen">
      <h3 className="text-lg font-bold mb-4">1. Variants (รูปแบบสี)</h3>
      <div className="flex flex-wrap gap-4">
        {/* Primary: สำหรับปุ่มหลัก (Save, Submit) */}
        <ActionButton onClick={handleClick}>บันทึกข้อมูล</ActionButton>

        {/* Secondary: สำหรับปุ่มรอง (Cancel, Back) */}
        <ActionButton variant="secondary">ยกเลิก</ActionButton>

        {/* Outline: ทางเลือกสำหรับปุ่มรอง */}
        <ActionButton variant="outline">ดูรายละเอียด</ActionButton>

        {/* Danger: ลบ หรือ ทำลาย */}
        <ActionButton variant="danger">ลบข้อมูล</ActionButton>

        {/* Ghost: สำหรับปุ่มที่ไม่เน้นมาก */}
        <ActionButton variant="ghost">ตั้งค่า</ActionButton>
      </div>

      <h3 className="text-lg font-bold mb-4">2. Sizes (ขนาด)</h3>
      <div className="flex items-end gap-4">
        <ActionButton size="sm">เล็ก (Small)</ActionButton>
        <ActionButton size="md">มาตรฐาน (Medium)</ActionButton>
        <ActionButton size="lg">ใหญ่ (Large)</ActionButton>
      </div>

      <h3 className="text-lg font-bold mb-4">3. States (สถานะ)</h3>
      <div className="flex gap-4">
        {/* Loading State */}
        <ActionButton isLoading>กำลังบันทึก...</ActionButton>

        {/* Disabled */}
        <ActionButton disabled>กดไม่ได้</ActionButton>
      </div>

      <h3 className="text-lg font-bold mb-4">4. With Icon (ใส่ไอคอน)</h3>
      <div className="flex gap-4">
        {/* ตัวอย่างใส่ SVG Icon ตรงๆ (ถ้าไม่มี lib) */}
        <ActionButton
          icon={
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          }
        >
          เพิ่มรายการใหม่
        </ActionButton>
      </div>
    </div>
  );
}
