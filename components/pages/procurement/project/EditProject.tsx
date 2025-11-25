"use client";
import React, { useEffect } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import { useForm } from "react-hook-form";
import {
  Save,
  ArrowLeft,
  FileSignature,
  Briefcase,
  User,
  LayoutDashboard,
} from "lucide-react";
import { mockPlans } from "@/data/mockPlans";
import { getProjectById } from "@/data/mockProjects";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";
import Input from "@/components/form/input/InputField";
import { useRouter } from "next/navigation";

interface Props {
  id: string;
}

export default function EditProject({ id }: Props) {
  const router = useRouter();
  const { control, handleSubmit, reset, setValue } = useForm({
    defaultValues: {
      planId: "",
      projectCode: "",
      projectName: "",
      fiscalYear: "",
      budgetAmount: 0,
      method: "",
      contractNo: "",
      contractDate: "",
      contractAmount: "",
      supplierName: "",
      supplierTaxId: "",
      startDate: "",
      endDate: "",
      warrantyPeriod: "1",
      projectManager: "",
      committee: "",
    },
  });

  useEffect(() => {
    const projectId = parseInt(id, 10);
    if (isNaN(projectId)) {
      alert("รหัสโครงการไม่ถูกต้อง");
      router.back();
      return;
    }

    const projectData = getProjectById(projectId);

    if (projectData) {
      // ใช้ reset เพื่อเติมข้อมูลทั้งหมดลงในฟอร์ม
      reset({
        ...projectData,
        contractAmount: projectData.contractAmount.toString(), // แปลงเป็น string สำหรับ input
      });
    } else {
      alert("ไม่พบข้อมูลโครงการ");
      router.back();
    }
  }, [id, reset, router]);

  const onSubmit = (data: any) => {
    console.log("Updated Project Data:", { id, ...data });
    alert("บันทึกการแก้ไขโครงการเรียบร้อยแล้ว");
    router.push("/procurement/project");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="แก้ไขโครงการ"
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
        <div className="max-w-7xl mx-auto space-y-6">
          {/* 1. เลือกแผนงาน (Source Selection) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <LayoutDashboard size={20} /> 1. แผนงานต้นทาง (Plan Source)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                name="planId"
                control={control}
                label="แผนจัดซื้อจัดจ้าง (Approved Plan)"
                required
                disabled // ไม่ให้แก้ไขแผนต้นทาง
                options={mockPlans.map((p) => ({
                  label: `${p.id} : ${p.projectName}`,
                  value: p.id,
                }))}
              />
              <Input
                name="projectCode"
                control={control}
                label="รหัสโครงการ (Project Code)"
                readOnly
                placeholder="-"
              />
            </div>
          </div>

          {/* 2. ข้อมูลโครงการ (Project Info) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <Briefcase size={20} /> 2. ข้อมูลสังเขปโครงการ (Project
              Information)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Input
                  name="projectName"
                  control={control}
                  label="ชื่อโครงการ (Project Name)"
                  readOnly
                  placeholder="-"
                />
              </div>
              <Input
                name="fiscalYear"
                control={control}
                label="ปีงบประมาณ"
                readOnly
                placeholder="-"
              />
              <Input
                name="method"
                control={control}
                label="วิธีจัดหา (Procurement Method)"
                readOnly
                placeholder="-"
              />
              <Input
                name="budgetAmount"
                control={control}
                label="วงเงินงบประมาณ (Plan Budget)"
                readOnly
                type="number"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* 3. ข้อมูลสัญญา (Contract Info) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <FileSignature size={20} /> 3. ข้อมูลสัญญา (Contract Details)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input
                name="contractNo"
                control={control}
                label="เลขที่สัญญา/ใบสั่งจ้าง"
                required
                placeholder="เช่น 15/2568"
              />
              <DatePicker
                name="contractDate"
                control={control}
                label="วันที่ลงนามสัญญา"
                required
              />
              <Input
                name="contractAmount"
                control={control}
                label="วงเงินสัญญา (Contract Value)"
                type="number"
                required
                placeholder="0.00"
              />

              {/* คู่สัญญา */}
              <div className="col-span-2">
                <Input
                  name="supplierName"
                  control={control}
                  label="ชื่อผู้ขาย/ผู้รับจ้าง (Supplier/Contractor)"
                  required
                  placeholder="ระบุชื่อบริษัท..."
                />
              </div>
              <Input
                name="supplierTaxId"
                control={control}
                label="เลขประจำตัวผู้เสียภาษี"
                placeholder="13 หลัก"
              />

              {/* ระยะเวลา */}
              <DatePicker
                name="startDate"
                control={control}
                label="วันเริ่มสัญญา (Start Date)"
                required
              />
              <DatePicker
                name="endDate"
                control={control}
                label="วันสิ้นสุดสัญญา (End Date)"
                required
              />
              <Input
                name="warrantyPeriod"
                control={control}
                label="การรับประกัน (Warranty)"
                placeholder="เช่น 1 ปี"
              />
            </div>
          </div>

          {/* 4. ผู้รับผิดชอบ (Responsibility) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <User size={20} /> 4. ผู้รับผิดชอบโครงการ (Responsibility)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                name="projectManager"
                control={control}
                label="ผู้บริหารโครงการ (Project Manager)"
                required
                placeholder="ระบุชื่อ-สกุล"
              />
              <Input
                name="committee"
                control={control}
                label="ประธานกรรมการตรวจรับ"
                placeholder="ระบุชื่อ-สกุล"
              />
            </div>
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
