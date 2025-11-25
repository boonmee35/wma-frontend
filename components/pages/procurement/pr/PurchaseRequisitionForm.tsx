"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useForm, useFieldArray, Controller } from "react-hook-form";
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
  ChevronDown,
  UploadCloud,
  CheckCircle2,
  PenTool,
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
  {
    id: "ITEM-006",
    code: "EQU-102",
    name: "คีย์บอร์ดไร้สาย Logitech K270",
    unit: "อัน",
    price: 690,
  },
];

type PRItem = {
  // เพิ่ม itemId เพื่อใช้กับ Autocomplete
  itemId: string;
  code: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
};

export default function PurchaseRequisitionForm() {
  const { control, watch, handleSubmit, setValue } = useForm({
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
      items: [
        { itemId: "", code: "", name: "", qty: 1, unit: "", price: 0 },
      ] as PRItem[],
      committeeType: "",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchItems = watch("items");
  const watchTorId = watch("torId");
  const watchStandardPrice = watch("standardPrice");

  // Logic สำหรับ Autocomplete ในตาราง
  // เราต้อง watch ทั้ง array เพื่อให้รู้ว่าแถวไหนมีการเปลี่ยนแปลง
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
        const selectedItemId = value.items?.[index]?.itemId;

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

  const totalAmount = (watchItems || []).reduce(
    (sum, item) => sum + Number(item.qty || 0) * Number(item.price || 0),
    0
  );

  const [committees, setCommittees] = useState([
    { id: 1, name: "นายสมชาย ใจดี", position: "ประธานกรรมการ" },
    { id: 2, name: "นางสาววิไลลักษณ์ รักงาน", position: "กรรมการ" },
  ]);

  // ใช้ useEffect เพื่อดักจับการเปลี่ยนแปลงของ torId
  useEffect(() => {
    if (watchTorId) {
      const tor = mockApprovedTORs.find((t) => t.id === watchTorId);
      if (tor) {
        setValue("subject", `ขออนุมัติจัดซื้อ/จ้าง ตาม${tor.projectName}`);
        setValue("budget", tor.budgetAmount);
        setValue("standardPrice", tor.medianPrice);
        setValue("method", tor.method === "bidding" ? "bidding" : "specific");
        setValue("department", tor.department);
        setValue(
          "reason",
          `${tor.rationale}\n\nวัตถุประสงค์:\n${tor.objective}`
        );
      }
    } else {
      // Optional: ถ้าต้องการล้างค่าเมื่อยกเลิกการเลือก
      // reset({ ...getValues(), subject: "", budget: 0, ... });
    }
  }, [watchTorId, setValue]);

  const onSubmit = (data: any) => {
    console.log("Form Data:", data);
    if (totalAmount > data.standardPrice) {
      alert(
        `คำเตือน: ยอดรวมขอซื้อ (${totalAmount.toLocaleString()}) เกินราคากลางที่กำหนดไว้ (${data.standardPrice.toLocaleString()})`
      );
    }
    alert("บันทึกข้อมูลเรียบร้อย");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="บันทึกคำขอจัดซื้อ/จัดจ้าง (PR)"
        actions={
          <>
            <Link href="/procurement/pr/print" passHref legacyBehavior>
              <ActionBtn
                type="button"
                variant="ghost"
                icon={<Printer size={18} />}
              >
                ตัวอย่างก่อนพิมพ์
              </ActionBtn>
            </Link>
            <ActionBtn
              type="button"
              variant="secondary"
              icon={<Save size={18} />}
              onClick={() => alert("บันทึกร่างแล้ว")}
            >
              บันทึกร่าง
            </ActionBtn>
            <ActionBtn
              type="submit"
              variant="primary"
              icon={<CheckCircle2 size={18} />}
            >
              บันทึกและส่งขออนุมัติ
            </ActionBtn>
          </>
        }
      >
        <div className="max-w-5xl mx-auto p-6 space-y-8">
          {/* Status Banner */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-blue-50/50 p-4 rounded-xl border border-blue-100 shadow-sm">
            <div className="space-y-1">
              <p className="text-sm text-slate-500">เลขที่เอกสาร (Auto Gen):</p>
              <h3 className="text-xl font-bold text-[#003B71] font-mono">
                PR-2567-10-001
              </h3>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold border border-yellow-200">
                สถานะ: ร่างเอกสาร (Draft)
              </span>
              <div className="text-right border-l pl-3 border-gray-200">
                <p className="text-xs text-slate-500">วันที่เอกสาร</p>
                <p className="font-medium text-gray-900">20 พ.ย. 2567</p>
              </div>
            </div>
          </div>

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
                  placeholder="-- ค้นหาและเลือก TOR ที่อนุมัติแล้ว --"
                  options={mockApprovedTORs.map((t) => ({
                    label: `[${t.id}] ${
                      t.projectName
                    } (ราคากลาง: ${t.medianPrice.toLocaleString()})`,
                    value: t.id,
                  }))}
                />
                {watchTorId && (
                  <p className="text-xs text-indigo-600 mt-2 ml-1 flex items-center gap-1">
                    <CheckCircle2 size={12} /> ดึงข้อมูลจาก TOR
                    และราคากลางเรียบร้อยแล้ว
                  </p>
                )}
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
                <p className="text-xs text-gray-500 mt-1">
                  ยอดงบประมาณที่ตั้งไว้ในแผน
                </p>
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
                <p className="text-xs text-gray-400 mt-1">
                  ข้อมูลเบื้องต้นถูกดึงมาจาก TOR สามารถแก้ไขเพิ่มเติมได้
                </p>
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
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="text-lg font-bold text-[#003B71]">
                3. รายการพัสดุ (Items)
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
                  {totalAmount > watchStandardPrice && (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-4 py-2 text-center bg-red-50 text-red-600 text-xs"
                      >
                        <div className="flex items-center justify-center gap-1">
                          <CheckCircle2 size={12} className="rotate-45" />{" "}
                          คำเตือน: ยอดรวมขอซื้อเกินราคากลางที่กำหนดใน TOR
                        </div>
                      </td>
                    </tr>
                  )}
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
                    options={[
                      { label: "คณะกรรมการตรวจรับพัสดุ", value: "check" },
                      { label: "คณะกรรมการพิจารณาผล", value: "eval" },
                    ]}
                  />
                </div>
                <ActionBtn
                  type="button"
                  size="sm"
                  variant="secondary"
                  icon={<User size={16} />}
                >
                  เพิ่มรายชื่อ
                </ActionBtn>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3 underline decoration-blue-200 decoration-2 underline-offset-4">
                ชุดคณะกรรมการตรวจรับพัสดุ (ที่เลือก)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {committees.map((person) => (
                  <div
                    key={person.id}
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
                    <button
                      type="button"
                      className="text-gray-400 hover:text-red-500 p-2 hover:bg-white rounded-full transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5. เอกสารประกอบ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-3 mb-4">
              5. เอกสารประกอบ (Attachments)
            </h4>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
              <div>
                <h5 className="font-semibold text-[#003B71] flex items-center gap-2">
                  <Printer size={16} /> ดำเนินการเอกสารภายนอก (Offline Process)
                </h5>
                <p className="text-xs text-gray-600 mt-1">
                  กรณีต้องการพิมพ์ Word เพื่อเสนอเซ็นนอกระบบ และนำกลับเข้ามาแนบ
                </p>
              </div>
              <div className="flex gap-2">
                <ActionBtn
                  type="button"
                  variant="outline"
                  icon={<FileOutput size={16} />}
                >
                  Export to Word
                </ActionBtn>
                <ActionBtn
                  type="button"
                  variant="primary"
                  icon={<Upload size={16} />}
                >
                  Import Signed Doc
                </ActionBtn>
              </div>
            </div>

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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center h-40 bg-gray-50 hover:bg-white transition-colors cursor-pointer group">
                <p className="text-sm text-gray-400 mb-3 group-hover:text-gray-600">
                  พื้นที่ลายมือชื่ออิเล็กทรอนิกส์ (ผู้ขอซื้อ)
                </p>
                <ActionBtn
                  type="button"
                  variant="ghost"
                  size="sm"
                  icon={<PenTool size={14} />}
                >
                  คลิกเพื่อเซ็นชื่อ
                </ActionBtn>
              </div>
              <div className="flex flex-col justify-center p-4 border rounded-xl bg-gray-50">
                <p className="text-sm text-gray-500 mb-1">ผู้ลงนาม:</p>
                <p className="text-lg font-bold text-gray-900">
                  นายทดสอบ ระบบพัสดุ
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  ตำแหน่ง:{" "}
                  <span className="font-semibold">เจ้าหน้าที่พัสดุ</span>
                </p>
                <p className="text-xs text-gray-400 mt-4 pt-4 border-t border-gray-200 flex items-center gap-1">
                  <CalendarIcon size={12} /> วันที่: 20 พ.ย. 2567
                </p>
              </div>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
