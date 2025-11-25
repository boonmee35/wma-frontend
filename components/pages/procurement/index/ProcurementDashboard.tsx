"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import { Activity, Wallet, FileText, AlertCircle } from "lucide-react";

export default function ProcurementDashboard() {
  return (
    <PageContentLayout title="ระบบการจัดซื้อจัดจ้าง (Procurement Dashboard)">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-lg text-[#003B71]">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">งบประมาณคงเหลือ</p>
            <h3 className="text-xl font-bold">12.5 M</h3>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-lg text-orange-600">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">โครงการรออนุมัติ</p>
            <h3 className="text-xl font-bold">5 รายการ</h3>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-lg text-green-600">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">สัญญาที่กำลังดำเนินงาน</p>
            <h3 className="text-xl font-bold">18 สัญญา</h3>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-lg text-red-600">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">เกินกำหนดส่งมอบ</p>
            <h3 className="text-xl font-bold">2 รายการ</h3>
          </div>
        </div>
      </div>
      {/* (ส่วนกราฟหรือตารางสรุปงานเร่งด่วนสามารถใส่เพิ่มตรงนี้ได้) */}
      <div className="bg-white h-64 rounded-xl border shadow-sm flex items-center justify-center text-gray-400">
        พื้นที่สำหรับกราฟแสดงสถานะโครงการ
      </div>
    </PageContentLayout>
  );
}
