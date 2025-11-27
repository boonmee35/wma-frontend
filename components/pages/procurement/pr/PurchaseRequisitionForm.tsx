"use client";
import React, { useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import {
  Save,
  RotateCcw,
  FileText,
  Printer,
  Plus,
  Trash2,
  User,
  Calendar as CalendarIcon,
  ChevronDown,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Wallet,
  PenTool,
} from "lucide-react";
import { useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import Input from "@/components/form/input/InputField";
import DatePicker from "@/components/form/date-picker";
import TextArea from "@/components/form/input/TextArea";
import RadioGroup from "@/components/form/input/Radio";
import DropzoneInput from "@/components/form/input/DropZone";
import Autocomplete from "@/components/form/input/Autocomplete";
import { mockBudget } from "@/data/mockBudget";

type PRItem = {
  itemId: string;
  code: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
};

// --- Mock Data for Autocomplete ---
const mockMaterials = [
  {
    id: "ITEM-001",
    code: "MAT-001",
    name: "กระดาษ A4 80 แกรม Double A",
    unit: "รีม",
    price: 120,
  },
  {
    id: "ITEM-002",
    code: "MAT-002",
    name: "ซองจดหมายขาว No.9/125",
    unit: "กล่อง",
    price: 85,
  },
  {
    id: "ITEM-003",
    code: "MAT-005",
    name: "ปากกาลูกลื่น สีน้ำเงิน 0.5mm",
    unit: "ด้าม",
    price: 5,
  },
  {
    id: "ITEM-004",
    code: "MAT-006",
    name: "ปากกาไวท์บอร์ด สีดำ",
    unit: "ด้าม",
    price: 25,
  },
  {
    id: "ITEM-005",
    code: "EQU-101",
    name: "เมาส์ไร้สาย Logitech M185",
    unit: "อัน",
    price: 350,
  },
];

// --- Main Component ---

export default function PurchaseRequisitionForm() {
  const router = useRouter();
  const { control, watch, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      budgetId: "", // อ้างอิงงบประมาณ

      // ข้อมูลพื้นฐาน
      subject: "",
      department: "",

      // ข้อมูลเงิน (Auto/Manual)
      budgetAmount: 0, // วงเงินงบประมาณคงเหลือ (Auto from Budget)
      standardPrice: 0, // ราคากลาง (User ต้องกรอกเอง)

      // รายละเอียด
      reason: "",
      method: "specific",
      criteria: "price",
      methodReason: "",

      useDate: "",
      items: [
        { itemId: "", code: "", name: "", qty: 1, unit: "", price: 0 },
      ] as PRItem[],

      committeeType: "new",
      attachments: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  // Watchers
  const watchItems = watch("items");
  const watchBudgetId = watch("budgetId");
  const watchBudgetAmount = watch("budgetAmount");
  const watchStandardPrice = watch("standardPrice");

  // คำนวณยอดรวมขอซื้อ
  const totalAmount = (watchItems || []).reduce(
    (sum, item) => sum + Number(item.qty || 0) * Number(item.price || 0),
    0
  );

  // Effect: เมื่อเลือกงบประมาณ -> ดึงข้อมูลและยอดคงเหลือมาแสดง
  useEffect(() => {
    if (watchBudgetId) {
      const bg = mockBudget.find((b) => b.id === watchBudgetId);
      if (bg) {
        setValue("subject", `ขออนุมัติจัดซื้อ/จ้าง (เบิกจาก: ${bg.name})`);
        setValue("budgetAmount", bg.balance); // Set Remaining as limit
        setValue("department", bg.department);
        // เนื่องจากไม่มี TOR เราต้องให้ User กรอกราคากลางเอง
        setValue("standardPrice", 0);
      }
    }
    // ไม่ต้องมี else reset() เพราะจะทำให้ฟอร์มล้างค่าตอนเริ่มต้น
  }, [watchBudgetId, setValue]);

  // Effect: Autocomplete logic for items table
  useEffect(() => {
    const subscription = watch((value, { name, type }) => {
      if (
        type === "change" &&
        name &&
        name.startsWith("items") &&
        name.endsWith(".itemId")
      ) {
        const parts = name.split(".");
        const index = parseInt(parts[1], 10);
        const selectedItemId = (value.items as PRItem[])?.[index]?.itemId;

        const material = mockMaterials.find((m) => m.id === selectedItemId);
        if (material) {
          setValue(`items.${index}.code`, material.code);
          setValue(`items.${index}.name`, material.name);
          setValue(`items.${index}.unit`, material.unit);
          setValue(`items.${index}.price`, material.price);
        }
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setValue]);

  const onSubmit = (data: any) => {
    console.log("PR Data:", data);
    // ตรวจสอบวงเงินงบประมาณ
    if (totalAmount > data.budgetAmount) {
      alert(
        `ไม่สามารถบันทึกได้! ยอดขอซื้อ (${totalAmount.toLocaleString()}) เกินวงเงินงบประมาณคงเหลือ (${data.budgetAmount.toLocaleString()})`
      );
      return;
    }
    alert("บันทึกคำขอ (PR) เรียบร้อยแล้ว");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="บันทึกคำขอจัดซื้อ/จัดจ้าง (PR)"
        actions={
          <div className="flex items-center gap-2">
            <ActionBtn
              type="button"
              variant="ghost"
              icon={<Printer size={18} />}
              onClick={() => window.print()}
            >
              พิมพ์แบบฟอร์ม
            </ActionBtn>
            <ActionBtn
              type="button"
              variant="secondary"
              icon={<RotateCcw size={18} />}
              onClick={() => reset()}
            >
              ล้างค่า
            </ActionBtn>
            <ActionBtn
              type="submit"
              variant="primary"
              icon={<Save size={18} />}
            >
              บันทึกและส่งอนุมัติ
            </ActionBtn>
          </div>
        }
      >
        <div className="max-w-5xl mx-auto space-y-6">
          {/* 1. ข้อมูลทั่วไปและแหล่งเงิน */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              1. ข้อมูลทั่วไปและแหล่งเงิน (General Info & Source of Fund)
            </h4>

            {/* เลือกงบประมาณ (แก้ไข: เอากรอบสีฟ้าออกแล้ว) */}
            <div className="mb-6">
              <Select
                name="budgetId"
                control={control}
                label="เลือกรายการงบประมาณ (Select Budget Code)"
                required
                placeholder="-- ค้นหารหัสงบประมาณ / ชื่อรายการ --"
                options={mockBudget.map((b) => ({
                  label: `[${b.projectCode}] ${
                    b.name
                  } (คงเหลือ: ${b.balance.toLocaleString()})`,
                  value: b.id,
                }))}
              />
              {watchBudgetId && (
                <div className="mt-2 flex gap-4 text-xs text-indigo-700">
                  <span className="flex items-center gap-1">
                    <Wallet size={12} /> งบปี:{" "}
                    {mockBudget.find((b) => b.id === watchBudgetId)?.year}
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={12} /> หน่วยงานเจ้าของงบ:{" "}
                    {mockBudget.find((b) => b.id === watchBudgetId)?.department}
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Input
                  name="subject"
                  control={control}
                  label="เรื่อง (Subject)"
                  required
                  placeholder="เช่น ขออนุมัติซื้อวัสดุสำนักงาน..."
                />
              </div>
              <Input
                name="department"
                control={control}
                label="หน่วยงานผู้ขอ (Requester Dept)"
                disabled
              />
              <DatePicker
                name="useDate"
                control={control}
                label="วันที่ต้องการใช้พัสดุ (Required Date)"
                required
              />
            </div>
          </div>

          {/* 2. งบประมาณและราคากลาง */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              2. การควบคุมวงเงิน (Budget Control)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <Input
                  name="budgetAmount"
                  control={control}
                  label="วงเงินงบประมาณคงเหลือ (Remaining Budget)"
                  type="number"
                  required
                  disabled
                />
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-gray-500">
                    ยอดเงินสูงสุดที่สามารถขอซื้อได้
                  </p>
                  <p
                    className={`text-xs font-bold ${
                      totalAmount > watchBudgetAmount
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    ยอดขอซื้อจริง: {totalAmount.toLocaleString()} บาท
                  </p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                {/* เนื่องจากไม่มี TOR ต้องกรอกราคากลางเอง */}
                <Input
                  name="standardPrice"
                  control={control}
                  label="ราคากลาง (Median Price)"
                  type="number"
                  required
                  placeholder="0.00"
                />
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-gray-500">
                    ระบุเพื่อเปรียบเทียบราคา
                  </p>
                  {totalAmount > watchStandardPrice &&
                    watchStandardPrice > 0 && (
                      <p className="text-xs text-orange-600 font-bold flex items-center gap-1">
                        <AlertTriangle size={12} /> สูงกว่าราคากลาง
                      </p>
                    )}
                </div>
              </div>
              <div className="col-span-2">
                <TextArea
                  name="reason"
                  control={control}
                  label="เหตุผลและความจำเป็น (Rationale)"
                  rows={3}
                  required
                  placeholder="ระบุเหตุผลความจำเป็น..."
                />
              </div>
            </div>
          </div>

          {/* 3. วิธีการและหลักเกณฑ์ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              3. วิธีการจัดหาและเกณฑ์พิจารณา
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                name="method"
                control={control}
                label="วิธีที่จะซื้อหรือจ้าง"
                required
                options={[
                  { label: "วิธีเฉพาะเจาะจง", value: "specific" },
                  {
                    label: "วิธีประกาศเชิญชวนทั่วไป (e-bidding)",
                    value: "bidding",
                  },
                  {
                    label: "วิธีตลาดอิเล็กทรอนิกส์ (e-market)",
                    value: "market",
                  },
                  { label: "วิธีคัดเลือก", value: "selection" },
                ]}
              />
              <RadioGroup
                name="criteria"
                control={control}
                label="หลักเกณฑ์การพิจารณา"
                required
                row
                options={[
                  { label: "เกณฑ์ราคา (Price)", value: "price" },
                  {
                    label: "เกณฑ์ประสิทธิภาพต่อราคา (Performance)",
                    value: "performance",
                  },
                ]}
              />
              <div className="col-span-2">
                <Input
                  name="methodReason"
                  control={control}
                  label="เหตุผลที่ต้องซื้อ/จ้างโดยวิธีนั้น (ถ้ามี)"
                  placeholder="เช่น วงเงินไม่เกิน 5 แสนบาท"
                />
              </div>
            </div>
          </div>

          {/* 4. รายการพัสดุ (Items) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="text-lg font-bold text-[#003B71]">
                4. รายการพัสดุ (Items)
              </h4>
              <ActionBtn
                type="button"
                size="sm"
                icon={<Plus size={16} />}
                onClick={() =>
                  append({
                    itemId: "",
                    code: "",
                    name: "",
                    qty: 1,
                    unit: "",
                    price: 0,
                  })
                }
              >
                เพิ่มรายการ
              </ActionBtn>
            </div>

            <div className="border rounded-lg shadow-sm">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-4 py-3 text-center w-12">#</th>
                    <th className="px-4 py-3 w-[150px]">รหัสพัสดุ (FSN)</th>
                    <th className="px-4 py-3">รายการ (Description)</th>
                    <th className="px-4 py-3 text-center w-24">จำนวน</th>
                    <th className="px-4 py-3 text-center w-24">หน่วย</th>
                    <th className="px-4 py-3 text-right w-32">ราคา/หน่วย</th>
                    <th className="px-4 py-3 text-right w-32">รวมเงิน</th>
                    <th className="px-4 py-3 text-center w-16">ลบ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {fields.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-center">{index + 1}</td>
                      <td className="px-4 py-3">
                        <input
                          readOnly
                          className="w-full bg-gray-50 border border-gray-200 rounded py-1 px-2 font-mono text-xs"
                          placeholder="-"
                          {...control.register(`items.${index}.code`)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Autocomplete
                          name={`items.${index}.itemId`}
                          control={control}
                          placeholder="ค้นหารายการพัสดุ..."
                          options={mockMaterials.map((m) => ({
                            value: m.id,
                            label: m.name,
                          }))}
                          required
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          type="number"
                          className="w-full text-center bg-white border border-gray-200 rounded py-1"
                          {...control.register(`items.${index}.qty`, {
                            valueAsNumber: true,
                          })}
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          readOnly
                          className="w-full text-center bg-gray-50 border border-gray-200 rounded py-1"
                          {...control.register(`items.${index}.unit`)}
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <input
                          type="number"
                          readOnly
                          className="w-full text-right bg-gray-50 border border-gray-200 rounded py-1 font-mono"
                          {...control.register(`items.${index}.price`, {
                            valueAsNumber: true,
                          })}
                        />
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-[#003B71]">
                        {(watchItems && watchItems[index]
                          ? (watchItems[index].qty || 0) *
                            (watchItems[index].price || 0)
                          : 0
                        ).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50/50 font-bold text-gray-800">
                    <td colSpan={6} className="px-4 py-3 text-right">
                      รวมเป็นเงินทั้งสิ้น
                    </td>
                    <td
                      className="px-4 py-3 text-right text-lg text-[#003B71]"
                      colSpan={2}
                    >
                      {totalAmount.toLocaleString()}
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
            {totalAmount > watchBudgetAmount && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
                <AlertTriangle size={18} />
                <b>คำเตือน:</b> ยอดเงินที่ขอซื้อ ({totalAmount.toLocaleString()}
                ) สูงกว่าวงเงินงบประมาณคงเหลือ (
                {watchBudgetAmount.toLocaleString()})
              </div>
            )}
          </div>

          {/* 5. ข้อเสนออื่นๆ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-3 mb-4">
              5. เอกสารประกอบ (Attachments)
            </h4>
            <DropzoneInput
              name="attachments"
              control={control}
              label="แนบไฟล์เอกสารเพิ่มเติม"
              hint="รองรับ PDF, Word, Excel, JPG ขนาดไม่เกิน 10MB"
              multiple
            />
          </div>

          {/* 6. การลงนาม */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-3 mb-4">
              6. การลงนาม (Signature)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              {/* ผู้ขอซื้อ */}
              <div className="flex flex-col items-center space-y-2">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 w-full h-32 flex flex-col items-center justify-center bg-gray-50 hover:bg-white transition-colors cursor-pointer group">
                  <p className="text-xs text-gray-400 mb-2 group-hover:text-gray-600">
                    ผู้ขอซื้อ/จ้าง
                  </p>
                  <ActionBtn
                    type="button"
                    variant="ghost"
                    size="sm"
                    icon={<PenTool size={14} />}
                  >
                    เซ็นชื่อ
                  </ActionBtn>
                </div>
                <p className="text-sm font-medium">(นายทดสอบ ระบบพัสดุ)</p>
                <p className="text-xs text-gray-500">เจ้าหน้าที่พัสดุ</p>
                <p className="text-xs text-gray-400">...../...../..........</p>
              </div>

              {/* หัวหน้าเจ้าหน้าที่ */}
              <div className="flex flex-col items-center space-y-2">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 w-full h-32 flex flex-col items-center justify-center bg-gray-50">
                  <p className="text-xs text-gray-400">
                    หัวหน้าเจ้าหน้าที่พัสดุ
                  </p>
                </div>
                <p className="text-sm font-medium">
                  (........................................)
                </p>
                <p className="text-xs text-gray-500">หัวหน้าเจ้าหน้าที่พัสดุ</p>
                <p className="text-xs text-gray-400">...../...../..........</p>
              </div>

              {/* ผู้อนุมัติ */}
              <div className="flex flex-col items-center space-y-2">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 w-full h-32 flex flex-col items-center justify-center bg-gray-50">
                  <p className="text-xs text-gray-400">ผู้อำนวยการกองพัสดุฯ</p>
                </div>
                <p className="text-sm font-medium">
                  (........................................)
                </p>
                <p className="text-xs text-gray-500">
                  ผู้อำนวยการกองพัสดุและบริการ
                </p>
                <p className="text-xs text-gray-400">...../...../..........</p>
              </div>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
