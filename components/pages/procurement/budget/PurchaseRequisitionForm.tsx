"use client";
import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout"; // Component ที่ทำไว้ก่อนหน้า
import ActionButton from "@/components/buttons/ActionBtn"; // Component ที่ทำไว้ก่อนหน้า
import {
  Save,
  FileText,
  Printer,
  Plus,
  Trash2,
  Upload,
  FileOutput,
  Calendar,
  Search,
  User,
  Calculator,
} from "lucide-react";

export default function PurchaseRequisitionForm() {
  // --- Mock State สำหรับการทำ Wireframe ---
  const [items, setItems] = useState([
    {
      id: 1,
      code: "MAT-001",
      name: "กระดาษ A4 80 แกรม",
      qty: 50,
      unit: "รีม",
      price: 120,
      total: 6000,
    },
    {
      id: 2,
      code: "MAT-005",
      name: "ปากกาลูกลื่น สีน้ำเงิน",
      qty: 100,
      unit: "ด้าม",
      price: 5,
      total: 500,
    },
  ]);

  const [committees, setCommittees] = useState([
    { id: 1, name: "นายสมชาย ใจดี", position: "ประธานกรรมการ" },
    { id: 2, name: "นางสาววิไลลักษณ์ รักงาน", position: "กรรมการ" },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <PageContentLayout
        title="บันทึกคำขอจัดซื้อ/จัดจ้าง (Purchase Requisition)"
        actions={
          <>
            <ActionButton href={`/procurement/budget/bill`} variant="ghost" icon={<Printer size={18} />}>
              ตัวอย่างก่อนพิมพ์
            </ActionButton>
            <ActionButton variant="secondary" icon={<FileText size={18} />}>
              บันทึกร่าง
            </ActionButton>
            <ActionButton variant="primary" icon={<Save size={18} />}>
              บันทึกและส่งขออนุมัติ
            </ActionButton>
          </>
        }
      >
        {/* --- Form Container --- */}
        <div className="max-w-5xl mx-auto space-y-8">
          {/* 1. Header & Status Info */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-blue-50/50 p-4 rounded-lg border border-blue-100">
            <div className="space-y-1">
              <p className="text-sm text-slate-500">เลขที่เอกสาร (Auto Gen):</p>
              <h3 className="text-xl font-bold text-[#003B71]">
                PR-2567-10-001
              </h3>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold">
                สถานะ: ร่างเอกสาร (Draft)
              </span>
              <div className="text-right">
                <p className="text-xs text-slate-500">วันที่เอกสาร</p>
                <p className="font-medium">20 พ.ย. 2567</p>
              </div>
            </div>
          </div>

          {/* 2. ข้อมูลทั่วไป (General Info) - อ้างอิง TOR 8.4.3.1.1 - 8.4.3.1.6 */}
          <section className="space-y-4">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-2">
              1. ข้อมูลทั่วไปและงบประมาณ
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">
                  เรื่อง <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none"
                  placeholder="เช่น ขออนุมัติจัดซื้อวัสดุสำนักงาน ประจำเดือน..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  หน่วยงานเจ้าของเรื่อง
                </label>
                <input
                  type="text"
                  value="กองพัสดุและบริการ"
                  disabled
                  className="w-full p-2.5 bg-gray-100 border border-gray-300 rounded-lg text-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  วันที่ต้องการใช้พัสดุ <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  วงเงินงบประมาณ (บาท) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    className="w-full p-2.5 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none text-right font-medium"
                    placeholder="0.00"
                  />
                  <span className="absolute left-3 top-2.5 text-gray-400">
                    ฿
                  </span>
                </div>
                <p className="text-xs text-green-600 mt-1">
                  * เพียงพอต่อการเบิกจ่าย (คงเหลือ: 50,000 บาท)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  ราคากลาง (บาท) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    className="w-full p-2.5 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none text-right font-medium"
                    placeholder="0.00"
                  />
                  <span className="absolute left-3 top-2.5 text-gray-400">
                    ฿
                  </span>
                </div>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">
                  เหตุผลและความจำเป็น <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none"
                  placeholder="อธิบายเหตุผลความจำเป็นในการจัดซื้อครั้งนี้..."
                ></textarea>
              </div>
            </div>
          </section>

          {/* 3. วิธีการจัดซื้อจัดจ้าง (Procurement Method) - อ้างอิง TOR 8.4.3.1.6 - 8.4.3.1.7 */}
          <section className="space-y-4">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-2">
              2. วิธีการและหลักเกณฑ์
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">
                  วิธีที่จะซื้อหรือจ้าง <span className="text-red-500">*</span>
                </label>
                <select className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none bg-white">
                  <option>วิธีเฉพาะเจาะจง</option>
                  <option>วิธีประกาศเชิญชวนทั่วไป (e-bidding)</option>
                  <option>วิธีตลาดอิเล็กทรอนิกส์ (e-market)</option>
                  <option>วิธีคัดเลือก</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  หลักเกณฑ์การพิจารณา <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-4 mt-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="criteria"
                      className="w-4 h-4 text-[#003B71]"
                      defaultChecked
                    />
                    <span>เกณฑ์ราคา (Price)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="criteria"
                      className="w-4 h-4 text-[#003B71]"
                    />
                    <span>เกณฑ์ประสิทธิภาพต่อราคา (Price Performance)</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* 4. รายการพัสดุ (Items) - อ้างอิง TOR 8.4.3.1.2 */}
          <section className="space-y-4">
            <div className="flex justify-between items-end border-b pb-2">
              <h4 className="text-lg font-bold text-[#003B71]">
                3. รายการพัสดุ
              </h4>
              <ActionButton size="sm" icon={<Plus size={16} />}>
                เพิ่มรายการ
              </ActionButton>
            </div>

            <div className="overflow-x-auto border rounded-lg shadow-sm">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-4 py-3 text-center w-12">#</th>
                    <th className="px-4 py-3">รหัสพัสดุ (FSN)</th>
                    <th className="px-4 py-3">รายการ</th>
                    <th className="px-4 py-3 text-center">จำนวน</th>
                    <th className="px-4 py-3 text-center">หน่วย</th>
                    <th className="px-4 py-3 text-right">ราคา/หน่วย</th>
                    <th className="px-4 py-3 text-right">รวมเงิน</th>
                    <th className="px-4 py-3 text-center w-16">ลบ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {items.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-center">{index + 1}</td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {item.code}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {item.name}
                      </td>
                      <td className="px-4 py-3 text-center">{item.qty}</td>
                      <td className="px-4 py-3 text-center">{item.unit}</td>
                      <td className="px-4 py-3 text-right">
                        {item.price.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-[#003B71]">
                        {item.total.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button className="text-red-400 hover:text-red-600 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50/30 font-bold text-gray-800">
                    <td colSpan={6} className="px-4 py-3 text-right">
                      รวมเป็นเงินทั้งสิ้น
                    </td>
                    <td className="px-4 py-3 text-right text-[#003B71]">
                      6,500.00
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. คณะกรรมการ (Committees) - อ้างอิง TOR 8.4.3.5 */}
          <section className="space-y-4">
            <div className="flex justify-between items-end border-b pb-2">
              <h4 className="text-lg font-bold text-[#003B71]">
                4. แต่งตั้งคณะกรรมการ
              </h4>
              <div className="flex gap-2">
                <select className="text-sm border border-gray-300 rounded-md p-1.5 bg-white">
                  <option>คณะกรรมการตรวจรับพัสดุ</option>
                  <option>คณะกรรมการพิจารณาผล</option>
                  <option>คณะกรรมการกำหนดราคากลาง</option>
                </select>
                <ActionButton
                  size="sm"
                  variant="secondary"
                  icon={<User size={16} />}
                >
                  เพิ่มรายชื่อ
                </ActionButton>
              </div>
            </div>

            <div className="bg-white border rounded-lg p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3 underline">
                ชุดคณะกรรมการตรวจรับพัสดุ
              </p>
              <div className="space-y-2">
                {committees.map((person, index) => (
                  <div
                    key={person.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#003B71] font-bold text-xs">
                        {person.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {person.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          ตำแหน่งในงานนี้:{" "}
                          <span className="font-semibold text-[#003B71]">
                            {person.position}
                          </span>
                        </p>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. เอกสารแนบ & Import/Export - อ้างอิง TOR 8.4.3.1.9 */}
          <section className="space-y-4">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-2">
              5. เอกสารประกอบ
            </h4>

            {/* ส่วน Import/Export ตาม TOR */}
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h5 className="font-semibold text-[#003B71]">
                  ดำเนินการเอกสารภายนอก (Offline Process)
                </h5>
                <p className="text-xs text-gray-600">
                  กรณีต้องการพิมพ์ Word เพื่อเสนอเซ็นนอกระบบ และนำกลับเข้ามา
                </p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-2 bg-white border border-blue-200 text-[#003B71] rounded-md text-sm hover:bg-blue-50 font-medium">
                  <FileOutput size={16} /> Export to Word
                </button>
                <button className="flex items-center gap-2 px-3 py-2 bg-[#003B71] text-white rounded-md text-sm hover:bg-[#002a52] font-medium">
                  <Upload size={16} /> Import Signed Doc
                </button>
              </div>
            </div>

            {/* Standard Attachment */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="flex flex-col items-center gap-2 text-gray-500">
                <Upload size={32} className="text-gray-300" />
                <p className="text-sm font-medium">
                  คลิกเพื่อแนบไฟล์ หรือ ลากไฟล์มาวางที่นี่
                </p>
                <p className="text-xs text-gray-400">
                  (รองรับ PDF, Word, Excel, JPG ขนาดไม่เกิน 10MB)
                </p>
              </div>
            </div>
          </section>

          {/* 7. ส่วนลงนาม (e-Signature Placeholder) */}
          <section className="space-y-4">
            <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-2">
              6. การลงนาม
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border rounded-lg p-4 flex flex-col items-center justify-center h-32 bg-gray-50">
                <p className="text-sm text-gray-400 mb-2">
                  พื้นที่ลายมือชื่ออิเล็กทรอนิกส์ (ผู้ขอซื้อ)
                </p>
                <button className="text-xs bg-white border px-3 py-1 rounded hover:bg-gray-100">
                  + คลิกเพื่อเซ็นชื่อ
                </button>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-sm font-medium">นายทดสอบ ระบบพัสดุ</p>
                <p className="text-xs text-gray-500">
                  ตำแหน่ง: เจ้าหน้าที่พัสดุ
                </p>
                <p className="text-xs text-gray-500">วันที่: 20 พ.ย. 2567</p>
              </div>
            </div>
          </section>
        </div>
        {/* --- End Form Container --- */}
      </PageContentLayout>
    </div>
  );
}
