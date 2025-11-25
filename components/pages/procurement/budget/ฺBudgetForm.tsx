"use client";
import React from "react";
import { useForm } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import TextArea from "@/components/form/input/TextArea";
import DatePicker from "@/components/form/date-picker";
import { Save, RotateCcw } from "lucide-react";

export default function BudgetForm() {
  // 1. Setup Form
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      fiscalYear: "2568",
      budgetType: "",
      projectCode: "BUD-68-XXX (Auto)", // Auto Gen
      projectName: "",
      amount: "",
      department: "กองพัสดุและบริการ",
      description: "",
      startDate: "",
      endDate: "",
      status: "Active",
    },
  });

  // 2. Submit Handler (Mock)
  const onSubmit = (data: any) => {
    console.log("Budget Data:", data);
    alert("บันทึกข้อมูลงบประมาณเรียบร้อย");
    // Redirect หรือ Reset Form ตาม Flow
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="บันทึกแผนงบประมาณประจำปี (Budget Planning)"
        actions={
          <>
            <ActionButton
              type="button"
              variant="secondary"
              icon={<RotateCcw size={16} />}
              onClick={() => reset()}
            >
              ล้างข้อมูล
            </ActionButton>
            <ActionButton
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
            >
              บันทึกข้อมูล
            </ActionButton>
          </>
        }
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Card 1: ข้อมูลหลัก */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4">
              1. ข้อมูลพื้นฐานงบประมาณ
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* แถว 1 */}
              <div>
                <Select
                  name="fiscalYear"
                  control={control}
                  label="ปีงบประมาณ"
                  required
                  options={[
                    { label: "2569", value: "2569" },
                    { label: "2568", value: "2568" },
                    { label: "2567", value: "2567" },
                  ]}
                />
              </div>
              <div>
                <Input
                  name="projectCode"
                  control={control}
                  label="รหัสงบประมาณ (System Auto)"
                  disabled
                  className="bg-gray-50"
                />
              </div>

              {/* แถว 2 */}
              <div className="col-span-2">
                <Input
                  name="projectName"
                  control={control}
                  label="ชื่อโครงการ / รายการงบประมาณ"
                  required
                  placeholder="เช่น ค่าครุภัณฑ์คอมพิวเตอร์ ประจำปี 2568"
                />
              </div>

              {/* แถว 3 */}
              <div>
                <Select
                  name="budgetType"
                  control={control}
                  label="ประเภทงบประมาณ"
                  required
                  options={[
                    { label: "งบลงทุน (Capital Expenditure)", value: "CAPEX" },
                    { label: "งบดำเนินงาน (Operating Expense)", value: "OPEX" },
                    { label: "งบรายจ่ายอื่น", value: "OTHER" },
                  ]}
                />
              </div>
              <div>
                <Select
                  name="department"
                  control={control}
                  label="หน่วยงานเจ้าของงบ"
                  options={[
                    { label: "กองพัสดุและบริการ", value: "procurement" },
                    { label: "กองเทคโนโลยีสารสนเทศ", value: "it" },
                    { label: "สำนักงานเลขานุการ", value: "secretary" },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Card 2: รายละเอียดการเงินและระยะเวลา */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4">
              2. วงเงินและระยะเวลา
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Input
                  name="amount"
                  control={control}
                  label="วงเงินงบประมาณที่ได้รับจัดสรร (บาท)"
                  type="number"
                  required
                  decimalPlaces={2}
                  placeholder="0.00"
                  className="text-lg font-bold text-[#003B71]"
                />
                <p className="text-xs text-gray-500 mt-1">
                  * ระบุยอดรวมทั้งปี (Total Amount)
                </p>
              </div>

              <div>
                <DatePicker
                  name="startDate"
                  control={control}
                  label="วันที่เริ่มใช้งบ"
                />
              </div>
              <div>
                <DatePicker
                  name="endDate"
                  control={control}
                  label="วันที่สิ้นสุดใช้งบ"
                />
              </div>

              <div className="col-span-2">
                <TextArea
                  name="description"
                  control={control}
                  label="รายละเอียดเพิ่มเติม / หมายเหตุ"
                  rows={3}
                  placeholder="ระบุรายละเอียดสังเขป หรือที่มาของงบประมาณ..."
                />
              </div>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
