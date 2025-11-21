"use client";
import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import {
  Settings,
  Save,
  Building2,
  Box,
  ShoppingCart,
  Percent,
  Edit,
} from "lucide-react";

export default function AdminSystemSettings() {
  const [moduleTab, setModuleTab] = useState("purchasing");

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      <PageContentLayout
        title="ผู้ดูแลระบบ : การตั้งค่าระบบและข้อมูลพื้นฐาน (Master Data)"
        actions={
          <ActionButton variant="primary" icon={<Save size={16} />}>
            บันทึกการตั้งค่า
          </ActionButton>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar Menu */}
          <div className="md:col-span-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden h-fit">
            <div className="p-4 bg-gray-50 border-b font-bold text-[#003B71] flex items-center gap-2">
              <Settings size={18} /> เลือกหัวข้อการตั้งค่า
            </div>
            <div className="flex flex-col">
              <button
                onClick={() => setModuleTab("purchasing")}
                className={`p-4 text-left text-sm font-medium border-l-4 hover:bg-gray-50 transition-all ${
                  moduleTab === "purchasing"
                    ? "border-[#003B71] bg-blue-50 text-[#003B71]"
                    : "border-transparent text-gray-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <ShoppingCart size={18} /> ระบบจัดซื้อ/จัดจ้าง
                </div>
              </button>
              <button
                onClick={() => setModuleTab("assets")}
                className={`p-4 text-left text-sm font-medium border-l-4 hover:bg-gray-50 transition-all ${
                  moduleTab === "assets"
                    ? "border-[#003B71] bg-blue-50 text-[#003B71]"
                    : "border-transparent text-gray-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Building2 size={18} /> ระบบสินทรัพย์ถาวร
                </div>
              </button>
              <button
                onClick={() => setModuleTab("inventory")}
                className={`p-4 text-left text-sm font-medium border-l-4 hover:bg-gray-50 transition-all ${
                  moduleTab === "inventory"
                    ? "border-[#003B71] bg-blue-50 text-[#003B71]"
                    : "border-transparent text-gray-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Box size={18} /> ระบบวัสดุคงคลัง
                </div>
              </button>
            </div>
          </div>

          {/* Settings Content */}
          <div className="md:col-span-3 space-y-6">
            {/* 1. Purchasing Settings [TOR 8.4.1] */}
            {moduleTab === "purchasing" && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-[#003B71] mb-4 border-b pb-2">
                    อัตราภาษี
                  </h4>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm mb-1">
                        อัตราภาษีมูลค่าเพิ่ม (VAT %)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          defaultValue={7}
                          className="border rounded p-2 w-full"
                        />
                        <Percent size={16} className="text-gray-400" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm mb-1">
                        ภาษีหัก ณ ที่จ่ายเริ่มต้น (WHT %)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          defaultValue={1}
                          className="border rounded p-2 w-full"
                        />
                        <Percent size={16} className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <div className="flex justify-between mb-4 border-b pb-2">
                    <h4 className="font-bold text-[#003B71]">
                      ประเภทคณะกรรมการ
                    </h4>
                    <button className="text-xs text-blue-600 hover:underline">
                      + เพิ่มประเภท
                    </button>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex justify-between p-2 bg-gray-50 rounded">
                      1. คณะกรรมการกำหนดราคากลาง{" "}
                      <Edit
                        size={14}
                        className="cursor-pointer text-gray-400"
                      />
                    </li>
                    <li className="flex justify-between p-2 bg-gray-50 rounded">
                      2. คณะกรรมการพิจารณาผล{" "}
                      <Edit
                        size={14}
                        className="cursor-pointer text-gray-400"
                      />
                    </li>
                    <li className="flex justify-between p-2 bg-gray-50 rounded">
                      3. คณะกรรมการตรวจรับพัสดุ{" "}
                      <Edit
                        size={14}
                        className="cursor-pointer text-gray-400"
                      />
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* 2. Assets Settings [TOR 8.5.1] */}
            {moduleTab === "assets" && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-[#003B71] mb-4 border-b pb-2">
                    เกณฑ์และค่าเสื่อมราคา [TOR 8.5.1.2 - 8.5.1.3]
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm mb-1">
                        มูลค่าขั้นต่ำในการขึ้นทะเบียนครุภัณฑ์ (บาท)
                      </label>
                      <input
                        type="number"
                        defaultValue={5000}
                        className="border rounded p-2 w-full"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        * ต่ำกว่านี้จะถือเป็นวัสดุคงทน/วัสดุสิ้นเปลือง
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm mb-1">
                        มูลค่าซากคงเหลือ (บาท)
                      </label>
                      <input
                        type="number"
                        defaultValue={1}
                        className="border rounded p-2 w-full"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-[#003B71] mb-4 border-b pb-2">
                    โครงสร้างรหัสพัสดุ (FSN) [TOR 8.5.1.1]
                  </h4>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      placeholder="กลุ่ม (Group)"
                      className="border rounded p-2 text-sm flex-1"
                    />
                    <input
                      type="text"
                      placeholder="ประเภท (Type)"
                      className="border rounded p-2 text-sm flex-1"
                    />
                    <input
                      type="text"
                      placeholder="ชนิด (Class)"
                      className="border rounded p-2 text-sm flex-1"
                    />
                    <ActionButton size="sm">ค้นหา/เพิ่ม</ActionButton>
                  </div>
                  <div className="h-32 bg-gray-50 rounded border border-dashed flex items-center justify-center text-gray-400 text-sm">
                    ตารางแสดงรายการ FSN Master Data
                  </div>
                </div>
              </div>
            )}

            {/* 3. Inventory Settings [TOR 8.6.1] */}
            {moduleTab === "inventory" && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <div className="flex justify-between mb-4 border-b pb-2">
                    <h4 className="font-bold text-[#003B71]">
                      จัดการคลังสินค้า (Multi-Warehouse) [TOR 8.6.1.1]
                    </h4>
                    <button className="text-xs text-blue-600 hover:underline">
                      + เพิ่มคลัง
                    </button>
                  </div>
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-2 text-left">รหัสคลัง</th>
                        <th className="p-2 text-left">ชื่อคลังวัสดุ</th>
                        <th className="p-2 text-center">ผู้ดูแล</th>
                        <th className="p-2 text-center">สถานะ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-2">WH-001</td>
                        <td className="p-2">คลังพัสดุกลาง (สำนักงานใหญ่)</td>
                        <td className="p-2 text-center">นายมีชัย</td>
                        <td className="p-2 text-center text-green-600">
                          Active
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2">WH-002</td>
                        <td className="p-2">คลังวัสดุคอมพิวเตอร์</td>
                        <td className="p-2 text-center">นายไอที</td>
                        <td className="p-2 text-center text-green-600">
                          Active
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <h4 className="font-bold text-[#003B71] mb-4 border-b pb-2">
                    ประเภทการปรับปรุงวัสดุ [TOR 8.6.1.6]
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="border p-3 rounded bg-gray-50">
                      <p className="font-semibold">ปรับปรุงเพิ่ม (+)</p>
                      <ul className="list-disc list-inside text-gray-600 mt-1">
                        <li>รับจากการบริจาค</li>
                        <li>ตรวจนับเกิน</li>
                        <li>รับโอนจากหน่วยงานอื่น</li>
                      </ul>
                    </div>
                    <div className="border p-3 rounded bg-gray-50">
                      <p className="font-semibold">ปรับปรุงลด (-)</p>
                      <ul className="list-disc list-inside text-gray-600 mt-1">
                        <li>ชำรุด/เสื่อมสภาพ</li>
                        <li>ตรวจนับขาด</li>
                        <li>โอนให้หน่วยงานอื่น</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </PageContentLayout>
    </div>
  );
}
