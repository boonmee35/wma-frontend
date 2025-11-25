"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Save,
  FileText,
  Printer,
  Plus,
  Trash2,
  Upload,
  FileOutput,
  User,
  Calendar as CalendarIcon,
  CheckCircle2,
  PenTool,
  ArrowLeft,
} from "lucide-react";
import ActionBtn from "@/components/buttons/ActionBtn";
import PageContentLayout from "@/components/layout/PageContentLayout";
import Input from "@/components/form/input/InputField";
import DatePicker from "@/components/form/date-picker";
import Select from "@/components/form/Select";
import TextArea from "@/components/form/input/TextArea";
import RadioGroup from "@/components/form/input/Radio";
import DropzoneInput from "@/components/form/input/DropZone";
import Autocomplete from "@/components/form/input/Autocomplete";

import { mockCommittees } from "@/data/mockCommittee";
import { getPrById, PurchaseRequisition } from "@/data/mockPrs"; // Path is now correct
import { useRouter } from "next/navigation";

// --- Mock Data ---
const mockApprovedTORs = [
  {
    id: "TOR-68-002",
    projectCode: "PROJ-2568-001",
    projectName: "จัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    budgetAmount: 2800000,
    medianPrice: 2800000,
    method: "bidding",
    department: "ฝ่ายเทคโนโลยีสารสนเทศ",
    rationale: "เนื่องจากเครื่องเดิมมีอายุการใช้งานเกิน 5 ปี...",
    objective: "เพื่อทดแทนเครื่องเดิมที่เสื่อมสภาพและรองรับการขยายตัวของระบบ",
  },
  {
    id: "TOR-68-003",
    projectCode: "PROJ-2568-002",
    projectName: "จัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1",
    budgetAmount: 45000,
    medianPrice: 44500,
    method: "specific",
    department: "ฝ่ายบริหารทั่วไป",
    rationale: "เพื่อใช้ในการดำเนินงานประจำวันของหน่วยงานต่างๆ",
    objective: "เพื่อให้มีวัสดุเพียงพอต่อการใช้งาน",
  },
];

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

type PRItem = {
  itemId: string;
  code: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
};

interface Props {
  id: string;
}

export default function EditPrForm({ id }: Props) {
  const router = useRouter();
  const { control, watch, handleSubmit, setValue, reset } = useForm<PurchaseRequisition>({
    defaultValues: {
      torId: "",
      subject: "",
      department: "",
      useDate: "",
      budget: 0,
      standardPrice: 0,
      reason: "",
      method: "specific",
      methodReason: "",
      criteria: "price",
      items: [{ itemId: "", code: "", name: "", qty: 1, unit: "", price: 0 }] as PRItem[],
      committeeType: "",
      attachments: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchItems = watch("items");
  const watchTorId = watch("torId");
  const watchStandardPrice = watch("standardPrice");
  const watchCommitteeType = watch("committeeType");

  const [selectedCommittee, setSelectedCommittee] = useState<any>(null);

  // Fetch data on mount
  useEffect(() => {
    const prData = getPrById(id);
    if (prData) {
      reset(prData);
    } else {
      alert("ไม่พบข้อมูลคำขอจัดซื้อ/จัดจ้าง");
      router.back();
    }
  }, [id, reset, router]);

  // Autocomplete logic for items table
  useEffect(() => {
    const subscription = watch((value, { name, type }) => {
      if (type === 'change' && name && name.startsWith('items') && name.endsWith('.itemId')) {
        const parts = name.split('.');
        const index = parseInt(parts[1], 10);
        const selectedItemId = (value.items as PRItem[])?.[index]?.itemId;
        
        const material = mockMaterials.find(m => m.id === selectedItemId);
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

  const totalAmount = (watchItems || []).reduce(
    (sum, item) => sum + Number(item.qty || 0) * Number(item.price || 0),
    0
  );

  useEffect(() => {
    const committee = mockCommittees.find(c => c.id === Number(watchCommitteeType));
    setSelectedCommittee(committee || null);
  }, [watchCommitteeType]);

  const onSubmit = (data: any) => {
    console.log("Updated Form Data:", { id, ...data });
    alert("บันทึกการแก้ไขข้อมูลเรียบร้อย");
    router.push("/procurement/pr");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="แก้ไขคำขอจัดซื้อ/จัดจ้าง (PR)"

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
            <ActionBtn type="submit" variant="primary" icon={<Save size={18} />}>
              บันทึกการแก้ไข
            </ActionBtn>
          </>
        }
      >
        <div className="max-w-5xl mx-auto p-6 space-y-8">
          {/* Sections from PurchaseRequisitionForm... */}
          {/* 1. ข้อมูลทั่วไปและงบประมาณ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-3 mb-4">
              1. ข้อมูลทั่วไปและงบประมาณ
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Select
                  name="torId"
                  control={control}
                  label="อ้างอิงรายการร่างข้อกำหนด (Select Approved TOR)"
                  required
                  disabled
                  placeholder="-- ค้นหาและเลือก TOR ที่อนุมัติแล้ว --"
                  options={mockApprovedTORs.map((t) => ({
                    label: `[${t.id}] ${t.projectName} (ราคากลาง: ${t.medianPrice.toLocaleString()})`,
                    value: t.id,
                  }))}
                />
              </div>

              <div className="col-span-2">
                <Input
                  name="subject"
                  control={control}
                  label="เรื่อง (Subject)"
                  required
                  placeholder="ระบุเรื่อง..."
                />
              </div>

              <Input
                name="department"
                control={control}
                label="หน่วยงานเจ้าของเรื่อง"
                disabled
              />
              <DatePicker
                name="useDate"
                control={control}
                label="วันที่ต้องการใช้พัสดุ"
                required
              />

              <div>
                <Input
                  name="budget"
                  control={control}
                  label="วงเงินงบประมาณ (Budget)"
                  type="number"
                  required
                  disabled
                  decimalPlaces={2}
                />
              </div>

              <div>
                <Input
                  name="standardPrice"
                  control={control}
                  label="ราคากลาง (Median Price)"
                  type="number"
                  required
                  disabled
                  decimalPlaces={2}
                />
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-gray-500">อ้างอิงจากใบ TOR</p>
                  <p
                    className={`text-xs font-bold ${
                      totalAmount > watchStandardPrice
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    ยอดขอซื้อ: {totalAmount.toLocaleString()} บาท
                  </p>
                </div>
              </div>

              <div className="col-span-2">
                <TextArea
                  name="reason"
                  control={control}
                  label="เหตุผลและความจำเป็น (Rationale)"
                  required
                  rows={4}
                  placeholder="อธิบายเหตุผลความจำเป็น..."
                />
              </div>
            </div>
          </div>

          {/* 2. วิธีการและหลักเกณฑ์ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-3 mb-4">
              2. วิธีการและหลักเกณฑ์
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                name="method"
                control={control}
                label="วิธีที่จะซื้อหรือจ้าง"
                required
                options={[
                  { label: "วิธีเฉพาะเจาะจง", value: "specific" },
                  { label: "วิธีประกาศเชิญชวนทั่วไป (e-bidding)", value: "bidding" },
                  { label: "วิธีตลาดอิเล็กทรอนิกส์ (e-market)", value: "market" },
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
                  { label: "เกณฑ์ประสิทธิภาพต่อราคา", value: "performance" },
                ]}
              />

              <div className="col-span-2">
                <Input
                  name="methodReason"
                  control={control}
                  label="เหตุผลที่ต้องซื้อหรือจ้างโดยวิธีนั้น"
                  placeholder="เช่น เนื่องจากวงเงินไม่เกิน 500,000 บาท..."
                />
              </div>
            </div>
          </div>

          {/* 3. รายการพัสดุ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="text-lg font-bold text-[#003B71]">
                3. รายการพัสดุ (Items)
              </h4>
              <ActionBtn
                type="button"
                size="sm"
                icon={<Plus size={16} />}
                onClick={() =>
                  append({ itemId: "", code: "", name: "", qty: 1, unit: "", price: 0 })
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
                    <th className="px-4 py-3">รายการ</th>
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
                      <td className="px-4 py-3 font-mono text-xs">
                        <Input
                          name={`items.${index}.code`}
                          control={control}
                          readOnly
                          placeholder="-"
                        />
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">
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
                          className="w-full text-center bg-transparent border border-gray-200 rounded py-1"
                          {...control.register(`items.${index}.qty`, {
                            valueAsNumber: true,
                          })}
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          readOnly
                          className="w-full text-center bg-transparent border border-gray-200 rounded py-1"
                          {...control.register(`items.${index}.unit`)}
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <input
                          readOnly
                          type="number"
                          className="w-full text-right bg-transparent border border-gray-200 rounded py-1 font-mono"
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
                        <ActionBtn
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => remove(index)}
                        >
                          <Trash2 size={16} />
                        </ActionBtn>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50/30 font-bold text-gray-800">
                    <td colSpan={6} className="px-4 py-3 text-right">
                      รวมเป็นเงินทั้งสิ้น
                    </td>
                    <td
                      className={`px-4 py-3 text-right text-lg ${
                        totalAmount > watchStandardPrice
                          ? "text-red-600"
                          : "text-[#003B71]"
                      }`}
                    >
                      {totalAmount.toLocaleString()}
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. แต่งตั้งคณะกรรมการ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="text-lg font-bold text-[#003B71]">
                4. แต่งตั้งคณะกรรมการ
              </h4>
              <div className="flex gap-2 items-center">
                <div className="w-64">
                  <Select
                    name="committeeType"
                    control={control}
                    placeholder="เลือกชุดคณะกรรมการ..."
                    options={mockCommittees.map((c) => ({
                      label: `[${c.orderNo}] คณะกรรมการสำหรับโครงการ ID: ${c.projectId}`,
                      value: c.id.toString(),
                    }))}
                  />
                </div>
              </div>
            </div>
            {selectedCommittee && (
              <div className="bg-white border border-gray-200 rounded-lg p-4 mt-4 animate-in fade-in">
                <p className="text-sm font-semibold text-gray-700 mb-3 underline decoration-blue-200 decoration-2 underline-offset-4">
                  ชุดคณะกรรมการที่เลือก: {selectedCommittee.orderNo}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedCommittee.committeeMembers.map((person: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#003B71] font-bold text-sm shadow-sm">
                          {person.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {person.name}
                          </p>
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            ตำแหน่ง:{" "}
                            <span className="font-semibold text-[#003B71]">
                              {person.position}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 5. เอกสารประกอบ */}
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
                  <ActionBtn type="button" variant="ghost" size="sm" icon={<PenTool size={14} />}>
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
                <p className="text-sm font-medium">(........................................)</p>
                <p className="text-xs text-gray-500">หัวหน้าเจ้าหน้าที่พัสดุ</p>
                <p className="text-xs text-gray-400">...../...../..........</p>
              </div>

              {/* ผู้อนุมัติ */}
              <div className="flex flex-col items-center space-y-2">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 w-full h-32 flex flex-col items-center justify-center bg-gray-50">
                  <p className="text-xs text-gray-400">
                    ผู้อำนวยการกองพัสดุฯ
                  </p>
                </div>
                <p className="text-sm font-medium">(........................................)</p>
                <p className="text-xs text-gray-500">ผู้อำนวยการกองพัสดุและบริการ</p>
                <p className="text-xs text-gray-400">...../...../..........</p>
              </div>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}