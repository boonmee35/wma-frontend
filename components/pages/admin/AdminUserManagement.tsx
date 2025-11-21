"use client";
import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import {
  User,
  Shield,
  Key,
  Edit,
  Trash2,
  RefreshCw,
  Plus,
  Lock,
} from "lucide-react";

export default function AdminUserManagement() {
  const [activeTab, setActiveTab] = useState("users");

  // Mock Data ผู้ใช้งาน
  const users = [
    {
      id: 1,
      name: "นายสมชาย ใจดี",
      username: "somchai.j",
      role: "เจ้าหน้าที่พัสดุ",
      dept: "กองพัสดุและบริการ",
      status: "Active",
    },
    {
      id: 2,
      name: "นางสาววิไลลักษณ์",
      username: "wilai.r",
      role: "หัวหน้าเจ้าหน้าที่พัสดุ",
      dept: "กองพัสดุและบริการ",
      status: "Active",
    },
    {
      id: 3,
      name: "นายกิตติพงศ์",
      username: "kittipong.w",
      role: "ผู้อำนวยการกอง",
      dept: "กองพัสดุและบริการ",
      status: "Locked",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      <PageContentLayout
        title="ผู้ดูแลระบบ : บริหารจัดการผู้ใช้งาน (User Management)"
        actions={
          <ActionButton variant="primary" icon={<Plus size={16} />}>
            เพิ่มผู้ใช้งานใหม่
          </ActionButton>
        }
      >
        {/* Tabs Navigation */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab("users")}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === "users"
                ? "border-[#003B71] text-[#003B71]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            รายชื่อผู้ใช้งาน
          </button>
          <button
            onClick={() => setActiveTab("policy")}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === "policy"
                ? "border-[#003B71] text-[#003B71]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            นโยบายความปลอดภัย (Password Policy)
          </button>
          <button
            onClick={() => setActiveTab("roles")}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === "roles"
                ? "border-[#003B71] text-[#003B71]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            กลุ่มและสิทธิ์ (Roles & Groups)
          </button>
        </div>

        {/* Content: Tab 1 Users List */}
        {activeTab === "users" && (
          <div className="space-y-4 animate-fade-in">
            {/* Search Filter */}
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                placeholder="ค้นหาชื่อ, Username..."
                className="border rounded-lg px-4 py-2 w-1/3 text-sm"
              />
              <select className="border rounded-lg px-4 py-2 text-sm bg-white">
                <option>ทุกแผนก</option>
                <option>กองพัสดุและบริการ</option>
                <option>ฝ่ายการเงิน</option>
              </select>
              <ActionButton variant="secondary">ค้นหา</ActionButton>
            </div>

            {/* Users Table */}
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-700 font-semibold">
                  <tr>
                    <th className="px-6 py-3">ชื่อ-นามสกุล</th>
                    <th className="px-6 py-3">Username</th>
                    <th className="px-6 py-3">สิทธิ์/บทบาท</th>
                    <th className="px-6 py-3">หน่วยงาน</th>
                    <th className="px-6 py-3 text-center">สถานะ</th>
                    <th className="px-6 py-3 text-center">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-blue-50/30">
                      <td className="px-6 py-4 font-medium text-[#003B71]">
                        {u.name}
                      </td>
                      <td className="px-6 py-4">{u.username}</td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">{u.dept}</td>
                      <td className="px-6 py-4 text-center">
                        {u.status === "Active" ? (
                          <span className="text-green-600 font-semibold text-xs">
                            ใช้งานปกติ
                          </span>
                        ) : (
                          <span className="text-red-500 font-semibold text-xs flex items-center justify-center gap-1">
                            <Lock size={12} /> ล็อค
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 flex justify-center gap-2">
                        <button
                          className="p-1.5 bg-gray-100 hover:bg-yellow-100 text-gray-600 hover:text-yellow-700 rounded"
                          title="รีเซ็ตรหัสผ่าน (TOR 8.1.14.5.5)"
                        >
                          <Key size={16} />
                        </button>
                        <button
                          className="p-1.5 bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-700 rounded"
                          title="แก้ไขข้อมูล"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="p-1.5 bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-700 rounded"
                          title="ลบ/ระงับสิทธิ์"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Content: Tab 2 Password Policy (TOR 8.1.14.4) */}
        {activeTab === "policy" && (
          <div className="max-w-2xl animate-fade-in space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-[#003B71] mb-4 flex items-center gap-2">
                <Shield size={20} /> ตั้งค่าความปลอดภัยรหัสผ่าน
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-3 items-center">
                  <label className="col-span-2 text-sm text-gray-700">
                    อายุการใช้งานรหัสผ่าน (วัน)
                  </label>
                  <input
                    type="number"
                    className="border rounded p-2 text-sm"
                    defaultValue={90}
                  />
                </div>
                <div className="grid grid-cols-3 items-center">
                  <label className="col-span-2 text-sm text-gray-700">
                    ความยาวรหัสผ่านขั้นต่ำ (ตัวอักษร)
                  </label>
                  <input
                    type="number"
                    className="border rounded p-2 text-sm"
                    defaultValue={8}
                  />
                </div>
                <div className="grid grid-cols-3 items-center">
                  <label className="col-span-2 text-sm text-gray-700">
                    จำนวนครั้งที่อนุญาตให้ Login ผิดพลาด
                  </label>
                  <input
                    type="number"
                    className="border rounded p-2 text-sm"
                    defaultValue={3}
                  />
                </div>
                <div className="flex items-center gap-3 pt-4">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 text-[#003B71]"
                  />
                  <label className="text-sm">
                    บังคับใช้อักขระพิเศษ ตัวเลข และตัวพิมพ์ใหญ่
                  </label>
                </div>
                <div className="pt-4">
                  <ActionButton variant="primary">บันทึกนโยบาย</ActionButton>
                </div>
              </div>
            </div>
          </div>
        )}
      </PageContentLayout>
    </div>
  );
}
