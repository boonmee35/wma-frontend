"use client";

import React, { useState, useRef } from "react";
import { mockInventoryLots, mockMaterials, mockWarehouses } from "@/data/mockInventory";
import DataTable, { Column } from "@/components/tables/DataTable";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import { FileDown, FileUp } from "lucide-react";

// --- Interfaces ---
interface StockCountItem {
  id: string; // Lot ID
  materialId: string;
  materialName: string;
  lotNo: string;
  locationCode: string;
  systemQty: number;
  countedQty: string;
  diff: number | null;
}

export default function StockList() {
  // State สำหรับข้อมูลการนับ
  const [stockData, setStockData] = useState<StockCountItem[]>([]);

  // State สำหรับรอบการตรวจนับ (Requirement 1)
  const [cycleInfo, setCycleInfo] = useState({
    title: `Cycle Count - ${new Date().toISOString().split('T')[0]}`,
    countDate: new Date().toISOString().split('T')[0],
    warehouse: "WH-MAIN"
  });

  // โหลดข้อมูลตั้งต้น
  React.useEffect(() => {
    const materialMap = new Map(mockMaterials.map((m) => [m.id, m.name]));
    const data = mockInventoryLots.map((lot) => ({
      id: lot.id,
      materialId: lot.materialId,
      materialName: materialMap.get(lot.materialId) || "N/A",
      lotNo: lot.lotNo,
      locationCode: lot.locationCode,
      systemQty: lot.currentQty,
      countedQty: "",
      diff: null,
    }));
    setStockData(data);
  }, []);

  // --- Feature: Mock Export (Requirement 2 & 3) ---
  const handleExportExcel = () => {
    // ยังไม่ต้อง Export จริง แค่แจ้งเตือน
    alert(`[Mockup] ระบบกำลังสร้างไฟล์ Excel สำหรับรอบ: ${cycleInfo.title}`);
  };

  // --- Feature: Mock Import (Requirement 4) ---
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // ยังไม่ต้องอ่านไฟล์จริง แค่แจ้งเตือน
    alert(`[Mockup] เลือกไฟล์ ${file.name} เรียบร้อย (ระบบยังไม่ประมวลผล)`);

    // Reset file input เพื่อให้เลือกไฟล์เดิมซ้ำได้ถ้าต้องการทดสอบ UI
    e.target.value = "";
  };

  // --- Logic การกรอกข้อมูลหน้าเว็บ (คงไว้เพื่อทดสอบ UI) ---
  const handleManualChange = (id: string, val: string) => {
    if (val !== "" && !/^\d+$/.test(val)) return;
    setStockData((prev) => prev.map((item) => {
      if (item.id === id) {
        const countVal = val === "" ? null : parseInt(val, 10);
        return { ...item, countedQty: val, diff: countVal !== null ? countVal - item.systemQty : null };
      }
      return item;
    }));
  };

  const columns: Column<StockCountItem>[] = [
    { header: "Material", accessorKey: "materialName" },
    { header: "Lot No.", accessorKey: "lotNo" },
    { header: "Location", accessorKey: "locationCode" },
    { header: "System", accessorKey: "systemQty", align: "center" },
    {
      header: "Counted",
      align: "center",
      render: (row) => (
        <input
          className={`border p-1 w-24 text-center rounded outline-none focus:ring-2 focus:ring-blue-500 ${row.countedQty ? 'bg-blue-50 border-blue-300 font-bold' : ''}`}
          value={row.countedQty}
          onChange={(e) => handleManualChange(row.id, e.target.value)}
          placeholder="ระบุยอด"
        />
      )
    },
    {
      header: "Diff",
      align: "center",
      render: (row) => (
        <span className={`font-bold ${row.diff === null ? "text-gray-300" :
            row.diff === 0 ? "text-green-600" : "text-red-500"
          }`}>
          {row.diff === null ? "-" : row.diff > 0 ? `+${row.diff}` : row.diff}
        </span>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <PageContentLayout
        title="ตรวจนับสินค้าคงคลัง (Cycle Count)"
        actions={
          <div className="flex gap-2">
            {/* Input file ซ่อนไว้ */}
            <input
              type="file"
              hidden
              ref={fileInputRef}
              accept=".xlsx, .xls"
              onChange={handleFileUpload}
            />

            <ActionButton
              icon={<FileDown size={18} />}
              title="ดาวน์โหลดแบบฟอร์ม"
              onClick={handleExportExcel}
              variant="outline"
            />
            <ActionButton
              icon={<FileUp size={18} />}
              title="นำเข้าผลนับ (Excel)"
              onClick={handleImportClick}
              variant="primary" // ปรับสีปุ่ม Import ให้เด่นขึ้น
            />
          </div>
        }
      >
        {/* Requirement 1: ส่วนจัดการรอบ (UI Only) */}
        <div className="bg-white p-5 rounded-lg shadow-sm mb-6 border border-gray-200">
          <h3 className="text-gray-800 font-semibold mb-3 border-b pb-2">กำหนดรอบการตรวจนับ</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อรอบเอกสาร</label>
              <input
                type="text"
                className="w-full border-gray-300 rounded-md shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                value={cycleInfo.title}
                onChange={(e) => setCycleInfo({ ...cycleInfo, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">วันที่ตัดยอด (Snapshot Date)</label>
              <input
                type="date"
                className="w-full border-gray-300 rounded-md shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                value={cycleInfo.countDate}
                onChange={(e) => setCycleInfo({ ...cycleInfo, countDate: e.target.value })}
              />
            </div>
            <div className="block text-sm font-medium text-gray-700 mb-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">เลือกคลังสินค้า</label>
              <select
                className="w-full border-gray-300 rounded-md shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500 bg-white"
                value={cycleInfo.warehouse}
                onChange={(e) => setCycleInfo({ ...cycleInfo, warehouse: e.target.value })}
              >
                {/* (Optional) Option แรกเป็นค่าว่าง หรือข้อความแนะนำ */}
                <option value="" disabled>-- กรุณาเลือกคลัง --</option>

                {/* ใช้ map วนลูปข้อมูลออกมา */}
                {mockWarehouses.map((wh) => (
                  <option key={wh.id} value={wh.id}>
                    {wh.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={stockData}
          keyExtractor={(item) => item.id}
          enableSearch
          searchPlaceholder="ค้นหา Material, Lot No..."
        />
      </PageContentLayout>
    </div>
  );
}