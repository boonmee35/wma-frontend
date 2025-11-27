"use client";
import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Save,
  RotateCcw,
  Megaphone, // ไอคอนประกาศ
  FileText,
  Calendar,
  Clock,
  DollarSign,
  UploadCloud,
  ChevronDown,
  AlertCircle,
  Printer,
} from "lucide-react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import Input from "@/components/form/input/InputField";
import DatePicker from "@/components/form/date-picker";
import DropzoneInput from "@/components/form/input/DropZone";

import { mockTors } from "@/data/mockTors";

// --- Mock Data: TORs (assuming approved TORs are in mockTors) ---
const mockApprovedTors = mockTors.map((tor) => ({
  torId: tor.id,
  subject: tor.subject,
  budget: tor.budgetAmount,
  medianPrice: tor.medianPriceTotal,
  medianPriceMin: tor.medianPriceMin,
  medianPriceMax: tor.medianPriceMax,
  method: tor.method,
}));

export default function AnnouncementCreatePage() {
  const { control, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      torId: "", // Changed from prId

      // General Info (Auto-fill)
      projectName: "",
      method: "",
      budget: 0,
      medianPrice: 0,
      medianPriceMin: 0,
      medianPriceMax: 0,

      // Announcement Details
      announcementNo: "",
      announcementDate: "",
      documentPrice: 0, // ค่าเอกสาร (ถ้ามี)

      // Schedule (Timeline)
      distributeStartDate: "", // วันเริ่มขาย/แจกเอกสาร
      distributeEndDate: "", // วันสิ้นสุดขาย/แจกเอกสาร
      questionEndDate: "", // วันสิ้นสุดรับคำถาม
      answerDate: "", // วันชี้แจง
      submissionDate: "", // วันยื่นข้อเสนอ
      submissionTime: "08:30", // เวลายื่นเริ่มต้น
      submissionTimeEnd: "16:30", // เวลายื่นสิ้นสุด
      openingDate: "", // วันเปิดซอง

      // Bid Bond
      bidBondPercent: 5, // % หลักประกันซอง
      bidBondAmount: 0, // จำนวนเงินหลักประกัน
    },
  });

  const watchTorId = watch("torId");
  const watchBudget = watch("budget");
  const watchBidBondPercent = watch("bidBondPercent");

  // ใช้ useEffect เพื่อติดตามการเปลี่ยนแปลงของ prId
  useEffect(() => {
    const tor = mockApprovedTors.find((t) => t.torId === watchTorId);
    if (tor) {
      setValue("projectName", tor.subject);
      setValue("method", tor.method);
      setValue("budget", tor.budget);
      setValue("medianPrice", tor.medianPrice);
      setValue("medianPriceMin", tor.medianPriceMin);
      setValue("medianPriceMax", tor.medianPriceMax);
      // การคำนวณ bidBondAmount จะถูกจัดการโดย useEffect ตัวถัดไป
    }
  }, [watchTorId, setValue]);

  // Auto Recalculate Bid Bond if budget or % changes
  useEffect(() => {
    if (watchBudget && watchBidBondPercent) {
      setValue("bidBondAmount", watchBudget * (watchBidBondPercent / 100));
    }
  }, [watchBudget, watchBidBondPercent, setValue]);

  const onSubmit = (data: any) => {
    console.log("Announcement Data:", data);
    alert("บันทึกร่างประกาศเชิญชวนเรียบร้อยแล้ว");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="สร้างประกาศเชิญชวน (Create Announcement)"
        actions={
          <>
            <ActionBtn
              type="button"
              variant="secondary"
              icon={<RotateCcw size={16} />}
              onClick={() => reset()}
            >
              ล้างข้อมูล
            </ActionBtn>
            <ActionBtn type="submit" variant="primary" icon={<Save size={16} />}>
              บันทึกประกาศ
            </ActionBtn>
          </>
        }
      >
        <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* 1. อ้างอิงและข้อมูลโครงการ */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
            1. ข้อมูลโครงการ (Project Info)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <Select
                name="torId"
                control={control}
                label="อ้างอิง TOR (Ref TOR No.)"
                required
                placeholder="-- เลือก TOR ที่อนุมัติแล้ว --"
                options={mockApprovedTors.map((t) => ({
                  label: `[${t.torId}] ${t.subject}`,
                  value: t.torId,
                }))}
              />
            </div>
            <Input
              name="projectName"
              control={control}
              label="ชื่อโครงการ"
              disabled
            />
            <Input name="method" control={control} label="วิธีจัดหา" disabled />
            <Input
              name="budget"
              control={control}
              label="วงเงินงบประมาณ (บาท)"
              type="number"
              disabled
            />
            <Input
              name="medianPrice"
              control={control}
              label="ราคากลาง (บาท)"
              type="number"
              disabled
            />
            <Input
              name="medianPriceMin"
              control={control}
              label="ราคาต่ำสุดที่สืบได้ (บาท)"
              type="number"
              disabled
            />
            <Input
              name="medianPriceMax"
              control={control}
              label="ราคาสูงสุดที่สืบได้ (บาท)"
              type="number"
              disabled
            />
          </div>
        </div>

        {/* 2. รายละเอียดประกาศ */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
            <FileText size={20} /> 2. รายละเอียดประกาศ (Announcement Details)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              name="announcementNo"
              control={control}
              label="เลขที่ประกาศ"
              required
              placeholder="เช่น 15/2568"
            />
            <DatePicker
              name="announcementDate"
              control={control}
              label="วันที่ประกาศ"
              required
            />
            <Input
              name="documentPrice"
              control={control}
              label="ค่าธรรมเนียมเอกสาร (บาท)"
              type="number"
              placeholder="0 (กรณีดาวน์โหลดฟรี)"
            />
          </div>
        </div>

        {/* 3. กำหนดการ (Timeline) - สำคัญมาก */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
            <Clock size={20} /> 3. กำหนดการ (Timeline)
          </h4>
          <div className="space-y-6">
            {/* แจกจ่ายเอกสาร */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h5 className="font-semibold text-gray-700 mb-3">
                ระยะเวลาขาย/แจกจ่ายเอกสาร
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DatePicker
                  name="distributeStartDate"
                  control={control}
                  label="วันที่เริ่มต้น"
                  required
                />
                <DatePicker
                  name="distributeEndDate"
                  control={control}
                  label="วันที่สิ้นสุด"
                  required
                />
              </div>
            </div>

            {/* ถาม-ตอบ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DatePicker
                name="questionEndDate"
                control={control}
                label="วันสุดท้ายการรับคำถาม"
              />
              <DatePicker
                name="answerDate"
                control={control}
                label="วันชี้แจงคำตอบ"
              />
            </div>

            {/* ยื่นข้อเสนอ */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h5 className="font-semibold text-[#003B71] mb-3">
                วันยื่นข้อเสนอและเสนอราคา
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DatePicker
                  name="submissionDate"
                  control={control}
                  label="วันที่ยื่นข้อเสนอ"
                  required
                />
                <Input
                  name="submissionTime"
                  control={control}
                  label="ตั้งแต่เวลา"
                  type="time"
                />
                <Input
                  name="submissionTimeEnd"
                  control={control}
                  label="ถึงเวลา"
                  type="time"
                />
              </div>
            </div>

            {/* เปิดซอง */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DatePicker
                name="openingDate"
                control={control}
                label="วันเปิดซอง/พิจารณาผล"
                required
              />
            </div>
          </div>
        </div>

        {/* 4. หลักประกันซอง (Bid Bond) */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
            <DollarSign size={20} /> 4. หลักประกันซอง (Bid Bond)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <Input
              name="bidBondPercent"
              control={control}
              label="อัตราร้อยละ (%)"
              type="number"
              placeholder="5"
            />
            <Input
              name="bidBondAmount"
              control={control}
              label="จำนวนเงินหลักประกัน (บาท)"
              type="number"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
            <AlertCircle size={12} /> ปกติกำหนดร้อยละ 5 ของวงเงินงบประมาณ
          </p>
        </div>

        {/* 5. เอกสารแนบ */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
            5. เอกสารแนบประกาศ (Attachments)
          </h4>
          <DropzoneInput
            name="attachments"
            control={control}
            label="แนบไฟล์ประกาศและเอกสารประกวดราคา (PDF)"
            hint="เช่น ประกาศเชิญชวนฉบับจริง, เอกสารประกวดราคา, แบบรูปรายการละเอียด"
            multiple
          />
        </div>
      </div>
      </PageContentLayout>
    </form>
  );
}
