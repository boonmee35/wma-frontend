"use client";
import React, { useState, useEffect } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import { useForm, Controller } from "react-hook-form";
import {
  Save,
  RotateCcw,
  FileSignature, // สำหรับไอคอนสัญญา
  Briefcase, // สำหรับไอคอนโครงการ
  User, // สำหรับผู้รับผิดชอบ
  Calendar, // สำหรับวันที่
  Building, // สำหรับคู่สัญญา
  ChevronDown,
  LayoutDashboard,
} from "lucide-react";
import { mockPlans } from "@/data/mockPlans";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";
import Input from "@/components/form/input/InputField";

export default function CreateProject() {
  const { control, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: {
      planId: "", // Reference to Mock Data
      projectCode: "", // รหัสโครงการ (Auto gen or Manual)
      projectName: "", // ดึงจาก Mock
      fiscalYear: "", // ดึงจาก Mock
      budgetAmount: 0, // ดึงจาก Mock
      method: "", // ดึงจาก Mock

      // -- Contract Fields --
      contractNo: "",
      contractDate: "",
      contractAmount: "",
      supplierName: "",
      supplierTaxId: "",
      startDate: "",
      endDate: "",
      warrantyPeriod: "1", // ปี

      // -- Responsibility --
      projectManager: "",
    },
  });

  const watchedPlanId = watch("planId");

  // เมื่อเลือก Plan ID ให้ดึงข้อมูลมาใส่ Form อัตโนมัติ
  useEffect(() => {
    if (watchedPlanId) {
      const plan = mockPlans.find((p) => p.id === watchedPlanId);
      if (plan) {
        setValue("projectName", plan.projectName);
        setValue("fiscalYear", plan.fiscalYear);
        setValue("budgetAmount", plan.amount);
        setValue("method", plan.method === "spec" ? "เฉพาะเจาะจง" : "e-Bidding");
        setValue("contractAmount", plan.amount.toString());
        setValue(
          "projectCode",
          `PROJ-${plan.fiscalYear}-${watchedPlanId.split("-")[2]}`
        );
      }
    }
  }, [watchedPlanId, setValue]);

  const onSubmit = (data: any) => {
    console.log("Project Data:", data);
    alert("บันทึกข้อมูลโครงการและสัญญาเรียบร้อยแล้ว");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="สร้างโครงการ"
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
              บันทึกโครงการ
            </ActionBtn>
          </>
        }
      >
        <div className="max-w-7xl mx-auto space-y-6">
        {/* 1. เลือกแผนงาน (Source Selection) */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
            <LayoutDashboard size={20} /> 1. เลือกแผนงานต้นทาง (Select Plan
            Source)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              name="planId"
              control={control}
              label="เลือกแผนจัดซื้อจัดจ้าง (Approved Plan)"
              required
              placeholder="-- เลือกแผนงาน --"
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
              placeholder="ระบบสร้างอัตโนมัติ..."
            />
          </div>
        </div>

        {/* 2. ข้อมูลโครงการ (Project Info) */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
            <Briefcase size={20} /> 2. ข้อมูลสังเขปโครงการ (Project Information)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <Input
                name="projectName"
                control={control}
                label="ชื่อโครงการ (Project Name)"
                readOnly // Read only because it comes from Plan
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
                // icon={Building}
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
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">
                การรับประกัน (Warranty)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none"
                  placeholder="1"
                />
                <select className="px-3 py-2 border border-gray-300 rounded-lg bg-white">
                  <option>ปี (Year)</option>
                  <option>เดือน (Month)</option>
                </select>
              </div>
            </div>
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
            //   icon={User}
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
