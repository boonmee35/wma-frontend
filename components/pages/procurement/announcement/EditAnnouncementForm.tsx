"use client";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Save,
  Megaphone,
  FileText,
  Clock,
  DollarSign,
  AlertCircle,
  Printer,
  ArrowLeft,
} from "lucide-react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import Input from "@/components/form/input/InputField";
import DatePicker from "@/components/form/date-picker";
import DropzoneInput from "@/components/form/input/DropZone";
import { useRouter } from "next/navigation";
import {
  getAnnouncementById,
  Announcement,
} from "@/data/mockAnnouncements";

// --- Mock Data: PR ที่อนุมัติแล้ว (ควรมาจากแหล่งเดียวกันกับหน้า Create) ---
const mockApprovedPRs = [
  {
    id: "PR-68-001",
    subject: "ขออนุมัติจัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    budget: 2800000,
    medianPrice: 2800000,
    method: "e-Bidding",
    department: "ฝ่ายเทคโนโลยีสารสนเทศ",
  },
  {
    id: "PR-68-002",
    subject: "ขออนุมัติจัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1",
    budget: 1200000,
    medianPrice: 1180000,
    method: "e-Bidding",
    department: "ฝ่ายบริหารทั่วไป",
  },
];

interface Props {
  id: string;
}

export default function EditAnnouncementForm({ id }: Props) {
  const router = useRouter();
  const { control, handleSubmit, setValue, watch, reset } = useForm<Announcement>();

  const watchBudget = watch("budget");
  const watchBidBondPercent = watch("bidBondPercent");

  // --- Fetch and populate data for editing ---
  useEffect(() => {
    const data = getAnnouncementById(id);
    if (data) {
      reset(data); // Populate form with existing data
    } else {
      alert("ไม่พบข้อมูลประกาศ");
      router.back();
    }
  }, [id, reset, router]);

  // Auto Recalculate Bid Bond if budget or % changes
  useEffect(() => {
    if (watchBudget && watchBidBondPercent) {
      setValue("bidBondAmount", watchBudget * (watchBidBondPercent / 100));
    }
  }, [watchBudget, watchBidBondPercent, setValue]);

  const onSubmit = (data: Announcement) => {
    console.log("Updated Announcement Data:", { ...data });
    alert("บันทึกการแก้ไขประกาศเชิญชวนเรียบร้อยแล้ว");
    router.push("/procurement/announcement");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="แก้ไขประกาศเชิญชวน (Edit Announcement)"
        actions={
          <>
            <ActionBtn
              type="button"
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => router.back()}
            >
              ย้อนกลับ
            </ActionBtn>
            <ActionBtn
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
            >
              บันทึกการแก้ไข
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
                  name="prId"
                  control={control}
                  label="อ้างอิงใบขอซื้อ/จ้าง (Ref PR No.)"
                  required
                  disabled // Disable PR selection in edit mode
                  placeholder="-- เลือกใบขอซื้อ/จ้างที่อนุมัติแล้ว --"
                  options={mockApprovedPRs.map((p) => ({
                    label: `[${p.id}] ${p.subject} (${p.method})`,
                    value: p.id,
                  }))}
                />
              </div>
              <Input
                name="projectName"
                control={control}
                label="ชื่อโครงการ"
                disabled
              />
              <Input
                name="method"
                control={control}
                label="วิธีจัดหา"
                disabled
              />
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

          {/* 3. กำหนดการ (Timeline) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              <Clock size={20} /> 3. กำหนดการ (Timeline)
            </h4>
            <div className="space-y-6">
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