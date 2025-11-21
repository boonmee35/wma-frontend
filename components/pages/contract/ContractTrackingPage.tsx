"use client";
import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import {
  Search,
  Filter,
  Eye,
  Edit,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
} from "lucide-react";

export default function ContractTrackingPage() {
  // Mock Data
  const contracts = [
    {
      id: 1,
      contractNo: "CN-67-001",
      project: "โครงการจ้างพัฒนาระบบบริหารงานพัสดุ",
      contractor: "บริษัท ไอที โซลูชั่น จำกัด",
      amount: 3000000,
      startDate: "01 ต.ค. 67",
      endDate: "30 ก.ย. 68",
      progress: 40, // % ความคืบหน้า
      status: "active", // active, warning, completed, late
      guaranteeEnd: "30 ก.ย. 69",
      installments: "2/5", // งวดที่ส่งมอบแล้ว / ทั้งหมด
    },
    {
      id: 2,
      contractNo: "CN-67-005",
      project: "ซื้อวัสดุสำนักงาน (สัญญาจะซื้อจะขาย)",
      contractor: "บริษัท ออฟฟิศซัพพลาย จำกัด",
      amount: 500000,
      startDate: "15 ต.ค. 67",
      endDate: "15 ต.ค. 68",
      progress: 80,
      status: "warning", // ใกล้หมดสัญญา
      guaranteeEnd: "15 ต.ค. 69",
      installments: "8/12",
    },
    {
      id: 3,
      contractNo: "CN-66-102",
      project: "จ้างเหมาบริการทำความสะอาด",
      contractor: "หจก. สะอาดดี",
      amount: 1200000,
      startDate: "01 ต.ค. 66",
      endDate: "30 ก.ย. 67",
      progress: 100,
      status: "completed", // ส่งมอบครบ/รอคืนหลักประกัน
      guaranteeEnd: "30 ธ.ค. 67", // ครบกำหนดคืนหลักประกัน
      installments: "12/12",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold flex items-center gap-1">
            <Clock size={12} /> กำลังดำเนินงาน
          </span>
        );
      case "warning":
        return (
          <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold flex items-center gap-1">
            <AlertTriangle size={12} /> ใกล้สิ้นสุด
          </span>
        );
      case "late":
        return (
          <span className="px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold flex items-center gap-1">
            <AlertTriangle size={12} /> เกินกำหนด (ค่าปรับ)
          </span>
        );
      case "completed":
        return (
          <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center gap-1">
            <CheckCircle size={12} /> ส่งมอบครบ
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      <PageContentLayout
        title="ติดตามและบริหารสัญญา (Contract Tracking)"
        actions={
          <ActionButton variant="secondary" icon={<FileText size={16} />}>
            ออกรายงานสรุป
          </ActionButton>
        }
      >
        {/* 1. Summary Cards (Dashboard) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500">สัญญาที่กำลังดำเนินงาน</p>
            <p className="text-2xl font-bold text-[#003B71]">24 รายการ</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500">สัญญาใกล้สิ้นสุด (30 วัน)</p>
            <p className="text-2xl font-bold text-yellow-600">3 รายการ</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500">เกินกำหนดส่งมอบ (ค่าปรับ)</p>
            <p className="text-2xl font-bold text-red-600">1 รายการ</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500">ครบกำหนดคืนหลักประกัน</p>
            <p className="text-2xl font-bold text-green-600">5 รายการ</p>
          </div>
        </div>

        {/* 2. Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="ค้นหาเลขที่สัญญา, ชื่อโครงการ, หรือคู่สัญญา..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#003B71] outline-none"
            />
          </div>
          <select className="p-2 border rounded-lg bg-white text-sm w-40">
            <option value="">สถานะทั้งหมด</option>
            <option value="active">กำลังดำเนินงาน</option>
            <option value="warning">ใกล้สิ้นสุด</option>
            <option value="completed">ส่งมอบครบ</option>
          </select>
          <ActionButton variant="secondary" icon={<Filter size={16} />}>
            ตัวกรองเพิ่มเติม
          </ActionButton>
        </div>

        {/* 3. Contract Table */}
        <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs">
              <tr>
                <th className="px-6 py-4">เลขที่สัญญา / โครงการ</th>
                <th className="px-6 py-4">คู่สัญญา</th>
                <th className="px-6 py-4 text-center">ระยะเวลาสัญญา</th>
                <th className="px-6 py-4 text-center">งวดงาน</th>
                <th className="px-6 py-4 w-48">ความคืบหน้า / สถานะ</th>
                <th className="px-6 py-4 text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {contracts.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-[#003B71]">
                        {item.contractNo}
                      </span>
                      <span className="text-gray-600 line-clamp-1">
                        {item.project}
                      </span>
                      <span className="text-xs text-gray-400">
                        มูลค่า: {item.amount.toLocaleString()} บ.
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{item.contractor}</td>
                  <td className="px-6 py-4 text-center text-xs">
                    <div className="bg-gray-100 px-2 py-1 rounded">
                      {item.startDate} - {item.endDate}
                    </div>
                    {item.status === "completed" && (
                      <div className="mt-1 text-green-600">
                        ประกันถึง: {item.guaranteeEnd}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">{item.installments}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-2">
                      {getStatusBadge(item.status)}
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-[#003B71] h-1.5 rounded-full"
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-right text-gray-500">
                        {item.progress}% เสร็จสิ้น
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        className="p-1.5 text-gray-500 hover:text-[#003B71] bg-gray-100 rounded hover:bg-blue-100 transition-colors"
                        title="ดูรายละเอียด"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="p-1.5 text-gray-500 hover:text-orange-600 bg-gray-100 rounded hover:bg-orange-100 transition-colors"
                        title="แก้ไขสัญญา/ขยายเวลา"
                      >
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageContentLayout>
    </div>
  );
}
