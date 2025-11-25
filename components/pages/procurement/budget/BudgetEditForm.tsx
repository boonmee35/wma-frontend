"use client";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import TextArea from "@/components/form/input/TextArea";
import DatePicker from "@/components/form/date-picker";
import { Save, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation"; // ใช้สำหรับ router.back()
import { mockBudget } from "@/data/mockBudget";

const getBudgetById = (id: string) => {
  return mockBudget.find((item) => item.id === id);
};

interface PageProps {
  id: string;
}

export default function BudgetEditForm({ id }: PageProps) {
  const router = useRouter();

  // 2. Setup Form (เริ่มด้วยค่าว่างก่อน แล้วค่อย reset เมื่อได้ data)
  const { control, handleSubmit, reset, setValue } = useForm({
    defaultValues: {
      fiscalYear: "",
      budgetType: "",
      projectCode: "",
      projectName: "",
      amount: "",
      department: "",
      description: "",
      startDate: "",
      endDate: "",
    },
  });

  // 3. Fetch Data on Mount
  useEffect(() => {
    // จำลองการโหลดข้อมูล
    const budgetData = getBudgetById(id);

    if (budgetData) {
      // Reset form ด้วยข้อมูลที่ดึงมา
      reset({
        fiscalYear: budgetData.year,
        budgetType: budgetData.typeCode, // ใช้ code ที่ตรงกับ value ของ Select
        projectCode: budgetData.projectCode,
        projectName: budgetData.name,
        amount: budgetData.amount.toString(), // Input รับ string
        department: budgetData.department,
        description: budgetData.description,
        startDate: budgetData.startDate,
        endDate: budgetData.endDate,
      });
    } else {
      alert("ไม่พบข้อมูลงบประมาณ");
      // router.push("/procurement/budget"); // Redirect กลับถ้าไม่เจอ
    }
  }, [id, reset]);

  // 4. Submit Handler
  const onSubmit = (data: any) => {
    console.log("Updated Data:", { id: id, ...data });
    alert(`บันทึกการแก้ไขรายการ ID: ${id} เรียบร้อยแล้ว`);
    router.push("/procurement/budget"); // กลับไปหน้ารายการ
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title={`แก้ไขแผนงบประมาณ`}
        actions={
          <>
            <ActionButton
              type="button"
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => router.back()}
            >
              ย้อนกลับ
            </ActionButton>
            <ActionButton
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
            >
              บันทึกการแก้ไข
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
              <div>
                <Select
                  name="fiscalYear"
                  control={control}
                  label="ปีงบประมาณ"
                  required
                  options={[
                    { label: "2568", value: "2568" },
                    { label: "2567", value: "2567" },
                  ]}
                />
              </div>
              <div>
                <Input
                  name="projectCode"
                  control={control}
                  label="รหัสงบประมาณ"
                  disabled
                  className="bg-gray-50"
                />
              </div>

              <div className="col-span-2">
                <Input
                  name="projectName"
                  control={control}
                  label="ชื่อโครงการ / รายการงบประมาณ"
                  required
                />
              </div>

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

          {/* Card 2: รายละเอียดการเงิน */}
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
                  className="text-lg font-bold text-[#003B71]"
                />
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
                />
              </div>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
