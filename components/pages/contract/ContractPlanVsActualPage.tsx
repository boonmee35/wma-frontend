"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import { Save, Download, CheckSquare, Square } from "lucide-react";

export default function ContractPlanVsActualPage() {
  // ขั้นตอนตาม TOR และวงจรจัดซื้อจัดจ้างภาครัฐ
  const steps = [
    "1. ขออนุมัติในหลักการดำเนินการจัดซื้อจัดจ้างจากผู้มีอำนาจ",
    "2. ออกแบบ/จัดทำข้อกำหนดและขอบเขตของงาน (TOR) / ราคากลาง",
    "3. แต่งตั้งคณะกรรมการ (กำหนดราคากลาง/TOR/พิจารณาผล/ตรวจรับ)",
    "4. เผยแพร่ประกาศประกวดราคา (e-bidding / e-market)",
    "5. ยื่นข้อเสนอ / เปิดซอง / พิจารณาผลการจัดซื้อจัดจ้าง",
    "6. อนุมัติสั่งซื้อสั่งจ้าง / ประกาศผู้ชนะการเสนอราคา",
    "7. ลงนามในสัญญา / ใบสั่งซื้อสั่งจ้าง (PO)",
    "8. เริ่มลงมือปฏิบัติงาน / บริหารสัญญา",
    "9. ส่งมอบงาน (งวดงานหรือส่งมอบทั้งหมด)",
    "10. ตรวจรับพัสดุ / ลงนามตรวจรับ",
    "11. เบิกจ่ายเงิน (Disbursement)",
    "12. คืนหลักประกันสัญญา (เมื่อครบกำหนด)",
  ];

  const months = [
    "ต.ค.",
    "พ.ย.",
    "ธ.ค.",
    "ม.ค.",
    "ก.พ.",
    "มี.ค.",
    "เม.ย.",
    "พ.ค.",
    "มิ.ย.",
    "ก.ค.",
    "ส.ค.",
    "ก.ย.",
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <PageContentLayout
        title="แผน-ผล การปฏิบัติงานจัดซื้อจัดจ้าง"
        actions={
          <>
            <ActionButton variant="secondary" icon={<Download size={16} />}>
              Export Excel
            </ActionButton>
            <ActionButton variant="primary" icon={<Save size={16} />}>
              บันทึกแผนงาน
            </ActionButton>
          </>
        }
      >
        {/* Header Controls */}
        <div className="mb-6 flex items-center justify-between bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                ปีงบประมาณ
              </label>
              <select className="border rounded p-1.5 text-sm bg-gray-50 font-bold text-[#003B71]">
                <option>2568</option>
                <option>2569</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                เลขที่โครงการ/สัญญา
              </label>
              <input
                type="text"
                className="border rounded p-1.5 text-sm w-64"
                placeholder="ระบุชื่อหรือเลขที่..."
                defaultValue="โครงการจัดทำระบบบริหารงานพัสดุ"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 border border-gray-300 rounded bg-white"></div>
              <span>แผน (Plan)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 border border-[#003B71] rounded bg-[#003B71]"></div>
              <span>ผล (Actual)</span>
            </div>
          </div>
        </div>

        {/* --- Gantt Chart Table --- */}
        <div className="overflow-x-auto border border-gray-300 rounded-lg bg-white shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              {/* Quarter Header */}
              <tr className="bg-gray-100 text-gray-600 text-xs">
                <th
                  className="p-3 border-r border-b border-gray-300 w-1/3 text-left bg-gray-50"
                  rowSpan={2}
                >
                  ขั้นตอนการปฏิบัติงานจัดซื้อ/จัดจ้าง
                </th>
                <th
                  colSpan={12}
                  className="p-2 border-b border-gray-300 text-center font-bold text-[#003B71] bg-blue-50"
                >
                  ปีงบประมาณ 2569
                </th>
              </tr>
              {/* Month Header */}
              <tr className="bg-gray-50 text-gray-700 text-xs font-semibold">
                {/* ไตรมาส 1 */}
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  ต.ค.
                </th>
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  พ.ย.
                </th>
                <th className="p-2 border-r border-gray-300 text-center w-12 bg-gray-100/50">
                  ธ.ค.
                </th>
                {/* ไตรมาส 2 */}
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  ม.ค.
                </th>
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  ก.พ.
                </th>
                <th className="p-2 border-r border-gray-300 text-center w-12 bg-gray-100/50">
                  มี.ค.
                </th>
                {/* ไตรมาส 3 */}
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  เม.ย.
                </th>
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  พ.ค.
                </th>
                <th className="p-2 border-r border-gray-300 text-center w-12 bg-gray-100/50">
                  มิ.ย.
                </th>
                {/* ไตรมาส 4 */}
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  ก.ค.
                </th>
                <th className="p-2 border-r border-gray-200 text-center w-12">
                  ส.ค.
                </th>
                <th className="p-2 text-center w-12">ก.ย.</th>
              </tr>
            </thead>

            <tbody>
              {steps.map((step, index) => (
                <tr
                  key={index}
                  className="hover:bg-blue-50/20 transition-colors border-b border-gray-100 last:border-none"
                >
                  <td className="p-3 border-r border-gray-300 text-gray-700 font-medium text-xs">
                    {step}
                  </td>
                  {months.map((month, mIndex) => {
                    // Logic จำลอง: ใส่สีบางช่องเพื่อแสดงตัวอย่าง "ผลงานจริง" (Actual)
                    // และ Checkbox เพื่อแสดง "แผน" (Plan)

                    // ตัวอย่าง: ขั้นตอนที่ 1-3 เสร็จในไตรมาสแรก
                    const isActualDone = index < 4 && mIndex < 3;

                    // ตัวอย่าง: ขั้นตอนที่ 5-6 เป็นแผนในไตรมาส 2
                    const isPlanned =
                      (index === 4 && mIndex === 3) ||
                      (index === 5 && mIndex === 4);

                    return (
                      <td
                        key={mIndex}
                        className={`p-2 text-center border-r ${
                          mIndex % 3 === 2
                            ? "border-gray-300 bg-gray-50/30"
                            : "border-gray-100"
                        }`}
                      >
                        <div className="flex items-center justify-center h-full w-full">
                          {/* Checkbox Design */}
                          <label className="relative cursor-pointer flex items-center justify-center w-6 h-6">
                            <input
                              type="checkbox"
                              className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded bg-white checked:bg-white checked:border-[#003B71] transition-all"
                              defaultChecked={isPlanned}
                            />
                            {/* Icon Check สำหรับ Plan */}
                            <CheckSquare className="absolute w-5 h-5 text-[#003B71] opacity-0 peer-checked:opacity-100 pointer-events-none" />

                            {/* Overlay สำหรับ Actual (ถ้ามีผลงานแล้ว จะถมสีทับ) */}
                            {isActualDone && (
                              <div className="absolute inset-0 bg-gray-300 rounded opacity-80 border border-gray-400 flex items-center justify-center"></div>
                            )}
                          </label>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer: Budget & Progress */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm border-t pt-4">
          <div>
            <label className="font-bold text-gray-700">หมายเหตุ:</label>
            <ul className="list-disc list-inside text-gray-500 text-xs mt-1">
              <li>
                ช่องสี่เหลี่ยม (<CheckSquare size={12} className="inline" />)
                คือ แผนงาน (Plan) ที่กำหนดไว้
              </li>
              <li>
                ช่องถมสีเทา (
                <span className="inline-block w-3 h-3 bg-gray-300 rounded-sm align-middle"></span>
                ) คือ ผลการดำเนินงานจริง (Actual)
              </li>
            </ul>
          </div>
          <div className="bg-gray-50 p-3 rounded border border-gray-200">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">งบประมาณรายจ่าย (บาท)</span>
              <span className="font-bold">3,000,000.00</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">เบิกจ่ายแล้ว (บาท)</span>
              <span className="font-bold text-green-600">
                450,000.00 (15.00%)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">คงเหลือ (บาท)</span>
              <span className="font-bold text-[#003B71]">2,550,000.00</span>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </div>
  );
}
