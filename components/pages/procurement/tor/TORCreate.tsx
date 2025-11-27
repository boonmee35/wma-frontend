"use client";
import React, { useEffect } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import { useForm, Controller } from "react-hook-form";
import {
  Save,
  RotateCcw,
  FileText,
  Briefcase,
  DollarSign,
  UploadCloud,
  ChevronDown,
  Paperclip,
} from "lucide-react";
import ActionBtn from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";
import TextArea from "@/components/form/input/TextArea";
import DropzoneInput from "@/components/form/input/DropZone";
import { mockProjects } from "@/data/mockProjects";

// --- Mock Data & Interface ---
export interface Project {
  id: number;
  projectCode: string;
  projectName: string;
  budgetAmount: number;
  method: string;
}

// --- Main Page Component ---
export default function CreateTorPage() {
  const { control, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      projectId: "",

      // Project Info (Read-only)
      projectCode: "",
      method: "",
      budgetAmount: "",

      // TOR Details
      background: "", // ความเป็นมา
      objective: "", // วัตถุประสงค์
      scopeOfWork: "", // ขอบเขตของงาน
      qualification: "", // คุณสมบัติผู้เสนอราคา
      deliveryTime: "", // ระยะเวลาส่งมอบ
      warranty: "", // การรับประกัน

      // Median Price
      medianPriceTotal: "", // ราคากลางรวม
      medianPriceMin: "", // ราคาต่ำสุด
      medianPriceMax: "", // ราคาสูงสุด
      medianPriceSource: "", // ที่มาของราคากลาง
      medianPriceDate: "", // วันที่กำหนดราคากลาง

      // Attachments
      attachments: [],
    },
  });

  const selectedProjectId = watch("projectId");

  // Auto-fill project info
  useEffect(() => {
    if (selectedProjectId) {
      const project = mockProjects.find(
        (p) => p.id === Number(selectedProjectId)
      );
      if (project) {
        setValue("projectCode", project.projectCode);
        setValue("method", project.method);
        setValue("budgetAmount", project.budgetAmount.toLocaleString());

        // Mock default values for smoother UX
        setValue(
          "background",
          `เนื่องด้วยหน่วยงานมีความจำเป็นต้อง${project.projectName} เพื่อรองรับการดำเนินงาน...`
        );
        setValue(
          "objective",
          "1. เพื่อเพิ่มประสิทธิภาพการทำงาน\n2. เพื่อให้มีวัสดุอุปกรณ์เพียงพอต่อการใช้งาน"
        );
      }
    } else {
      setValue("projectCode", "");
      setValue("method", "");
      setValue("budgetAmount", "");
      setValue("background", "");
      setValue("objective", "");
    }
  }, [selectedProjectId, setValue]);

  const onSubmit = (data: any) => {
    console.log("TOR Data:", data);
    alert("บันทึกร่าง TOR และราคากลางเรียบร้อยแล้ว");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="จัดทำร่างข้อกำหนด (TOR) และราคากลาง"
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
            <ActionBtn
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
            >
              บันทึกร่าง
            </ActionBtn>
          </>
        }
      >
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Section 1: ข้อมูลโครงการ (Project Info) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <Briefcase size={20} /> 1. ข้อมูลโครงการ (Project Information)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Select
                  name="projectId"
                  control={control}
                  label="เลือกโครงการ (Select Project)"
                  required
                  placeholder="-- เลือกโครงการเพื่อทำ TOR --"
                  options={mockProjects.map((p) => ({
                    label: `${p.projectCode} : ${p.projectName}`,
                    value: p.id.toString(),
                  }))}
                />
              </div>
              <Input
                name="budgetAmount"
                control={control}
                label="วงเงินงบประมาณ (Budget)"
                readOnly
                placeholder="0.00"
              />
              <Input
                name="method"
                control={control}
                label="วิธีจัดหา (Method)"
                readOnly
                placeholder="-"
              />
            </div>
          </div>

          {/* Section 2: รายละเอียด TOR (TOR Details) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <FileText size={20} /> 2. รายละเอียดขอบเขตงาน (Terms of Reference)
            </h4>
            <div className="space-y-6">
              <TextArea
                name="background"
                control={control}
                label="1. ความเป็นมา (Background / Rationale)"
                required
                placeholder="ระบุหลักการและเหตุผลความจำเป็น..."
              />
              <TextArea
                name="objective"
                control={control}
                label="2. วัตถุประสงค์ (Objectives)"
                required
                placeholder="ระบุวัตถุประสงค์ของการจัดซื้อจัดจ้าง..."
              />
              <TextArea
                name="qualification"
                control={control}
                label="3. คุณสมบัติผู้เสนอราคา (Bidder Qualifications)"
                required
                placeholder="- เป็นนิติบุคคลผู้มีอาชีพขายพัสดุที่ประกวดราคา..."
              />
              <TextArea
                name="scopeOfWork"
                control={control}
                label="4. ขอบเขตของงาน (Scope of Work / Specifications)"
                required
                rows={6}
                placeholder="ระบุรายละเอียดคุณลักษณะเฉพาะ (Spec) หรือขอบเขตงาน..."
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  name="deliveryTime"
                  control={control}
                  label="5. ระยะเวลาส่งมอบ (Delivery Time)"
                  required
                  placeholder="เช่น ภายใน 60 วัน นับถัดจากวันลงนามในสัญญา"
                />
                <Input
                  name="warranty"
                  control={control}
                  label="6. การรับประกันความชำรุดบกพร่อง (Warranty)"
                  required
                  placeholder="เช่น ไม่น้อยกว่า 1 ปี"
                />
              </div>
            </div>
          </div>

          {/* Section 3: ราคากลาง (Median Price) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <DollarSign size={20} /> 3. การกำหนดราคากลาง (Median Price
              Determination)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input
                name="medianPriceMin"
                control={control}
                label="ราคาต่ำสุดที่สืบได้ (บาท)"
                type="number"
                placeholder="0.00"
              />
              <Input
                name="medianPriceMax"
                control={control}
                label="ราคาสูงสุดที่สืบได้ (บาท)"
                type="number"
                placeholder="0.00"
              />
              <Input
                name="medianPriceTotal"
                control={control}
                label="วงเงินราคากลางรวม (บาท)"
                required
                type="number"
                placeholder="0.00"
              />
              <DatePicker
                name="medianPriceDate" 
                control={control}
                label="วันที่กำหนดราคากลาง"
                required
              />
              <div className="col-span-2">
                <Select
                  name="medianPriceSource"
                  control={control}
                  label="ที่มาของราคากลาง (Source of Median Price)"
                  required
                  placeholder="-- เลือกแหล่งที่มา --"
                  options={[
                    {
                      label: "ราคามาตรฐานครุภัณฑ์ (สำนักงบประมาณ)",
                      value: "std_budget",
                    },
                    {
                      label: "สืบราคาจากท้องตลาด (Market Price)",
                      value: "market",
                    },
                    {
                      label: "ราคาที่ได้มาจากการคำนวณตามหลักเกณฑ์",
                      value: "calc",
                    },
                    {
                      label: "ราคาเคยซื้อครั้งหลังสุดภายใน 2 ปี",
                      value: "history",
                    },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Section 4: เอกสารแนบ (Attachments) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <Paperclip size={20} /> 4. เอกสารแนบ (Attachments)
            </h4>
            <DropzoneInput
              name="attachments"
              control={control}
              label="อัปโหลดไฟล์ TOR, ราคากลาง, หรือเอกสารอื่นๆ ที่เกี่ยวข้อง"
              hint="รองรับไฟล์ .pdf, .doc, .docx, .jpg, .png ขนาดไม่เกิน 10MB"
              multiple
            />
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
