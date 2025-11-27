"use client";

import React, { useState, useMemo, useEffect } from "react";
import { mockInventoryLots, mockMaterials } from "@/data/mockInventory";
import DataTable, { Column } from "@/components/tables/DataTable";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import { Save, AlertTriangle } from "lucide-react";

// --- 1. Internal Components ---

// 1.1 Modal
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onConfirm?: () => void;
  confirmText?: string;
  confirmDisabled?: boolean;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, onConfirm, confirmText = "บันทึก", confirmDisabled }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        <div className="p-6">{children}</div>
        <div className="px-6 py-4 bg-gray-50 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100">ยกเลิก</button>
          {onConfirm && (
            <button
              onClick={onConfirm}
              disabled={confirmDisabled}
              className={`px-4 py-2 text-sm font-medium text-white rounded-md flex items-center gap-2 ${confirmDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
            >
              {confirmDisabled ? "กรุณาระบุข้อมูล" : confirmText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// --- 2. Main Page ---

interface StockCountItem {
  id: string; // Lot ID
  materialId: string;
  materialName: string;
  lotNo: string;
  locationCode: string;
  systemQty: number;
  countedQty: string; // ใช้ string เพื่อรองรับค่าว่าง
  diff: number | null;
}

const AdjustmentReason = [
  { value: "DAMAGED", label: "สินค้าชำรุด" },
  { value: "LOST", label: "สินค้าสูญหาย" },
  { value: "FOUND", label: "พบสินค้าเกิน (ไม่ทราบที่มา)" },
  { value: "MISCOUNT", label: "นับผิดพลาดในรอบก่อน" },
];

export default function StockList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<StockCountItem | null>(null);
  const [reason, setReason] = useState("");
  
  // สร้างข้อมูลตั้งต้น
  const initialData = useMemo((): StockCountItem[] => {
    const materialMap = new Map(mockMaterials.map((m) => [m.id, m.name]));
    return mockInventoryLots.map((lot) => ({
      id: lot.id,
      materialId: lot.materialId,
      materialName: materialMap.get(lot.materialId) || "N/A",
      lotNo: lot.lotNo,
      locationCode: lot.locationCode,
      systemQty: lot.currentQty,
      countedQty: "", // ยังไม่ได้นับ
      diff: null,
    }));
  }, []);

  const [stockData, setStockData] = useState<StockCountItem[]>(initialData);

  // Handle Input Change
  const handleCountChange = (lotId: string, value: string) => {
    // รับเฉพาะตัวเลข
    if (value !== "" && !/^\d+$/.test(value)) return;

    setStockData((prev) =>
      prev.map((item) => {
        if (item.id === lotId) {
          const countVal = value === "" ? null : parseInt(value, 10);
          return {
            ...item,
            countedQty: value,
            diff: countVal !== null ? countVal - item.systemQty : null,
          };
        }
        return item;
      })
    );
  };

  // Open Adjust Modal
  const handleAdjustClick = (item: StockCountItem) => {
    setCurrentItem(item);
    setReason("");
    setIsModalOpen(true);
  };

  // Confirm Adjustment
  const handleConfirm = () => {
    if (!currentItem) return;
    // TODO: เรียก API เพื่อบันทึก Transaction ประเภท ADJUSTMENT
    alert(`บันทึกปรับปรุงยอด ${currentItem.materialName} เรียบร้อย! \nสาเหตุ: ${reason}`);
    
    // Reset Row Logic (จำลองการปรับยอดสำเร็จ)
    setStockData((prev) =>
      prev.map((item) =>
        item.id === currentItem.id
          ? { ...item, systemQty: parseInt(item.countedQty) || 0, countedQty: "", diff: null }
          : item
      )
    );
    setIsModalOpen(false);
  };

  const columns: Column<StockCountItem>[] = [
    {
      header: "รายการวัสดุ",
      accessorKey: "materialName",
      render: (row) => (
        <div>
          <div className="font-semibold text-gray-800">{row.materialName}</div>
          <div className="text-xs text-gray-500">{row.materialId}</div>
        </div>
      ),
    },
    { header: "Lot No.", accessorKey: "lotNo", width: "150px" },
    { header: "Location", accessorKey: "locationCode", width: "100px", align: "center" },
    { header: "ระบบ", accessorKey: "systemQty", width: "80px", align: "center" },
    {
      header: "นับจริง",
      width: "120px",
      align: "center",
      render: (row) => (
        <input
          type="text"
          inputMode="numeric"
          className={`w-20 text-center border rounded-md py-1 focus:ring-2 focus:ring-blue-500 outline-none ${
            row.countedQty !== "" ? "border-blue-500 bg-blue-50 font-bold" : "border-gray-300"
          }`}
          placeholder="0"
          value={row.countedQty}
          onChange={(e) => handleCountChange(row.id, e.target.value)}
        />
      ),
    },
    {
      header: "ผลต่าง",
      width: "100px",
      align: "center",
      render: (row) => {
        if (row.diff === null) return <span className="text-gray-300">-</span>;
        if (row.diff === 0) return <span className="text-green-600 font-bold">✓ ตรง</span>;
        return (
          <span className={`font-bold ${row.diff > 0 ? "text-blue-600" : "text-red-600"}`}>
            {row.diff > 0 ? `+${row.diff}` : row.diff}
          </span>
        );
      },
    },
    {
      header: "Action",
      width: "100px",
      align: "center",
      render: (row) => (
        <ActionButton
          variant="outline"
          size="sm"
          title="ปรับยอด"
          icon={<Save size={16} />}
          disabled={row.diff === null || row.diff === 0} // ปิดปุ่มถ้ายอดตรงหรือยังไม่นับ
          onClick={() => handleAdjustClick(row)}
          className={row.diff !== 0 && row.diff !== null ? "border-red-200 text-red-600 hover:bg-red-50" : ""}
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <PageContentLayout title="ตรวจนับสินค้าคงคลัง (Cycle Count)">
        <DataTable
          columns={columns}
          data={stockData}
          keyExtractor={(item) => item.id}
          enableSearch
          searchPlaceholder="ค้นหา ชื่อ, Lot No..."
        />
      </PageContentLayout>

      {/* Modal ปรับยอด */}
      <Modal
        title="ยืนยันการปรับยอด (Adjustment)"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
        confirmDisabled={!reason}
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
             <AlertTriangle className="text-yellow-600 shrink-0" size={20} />
             <div className="text-sm text-yellow-800">
                คุณกำลังจะปรับเปลี่ยนยอดคงเหลือในระบบ การกระทำนี้จะถูกบันทึกในประวัติ Transaction
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm border-b pb-4">
             <div>
                <p className="text-gray-500">สินค้า</p>
                <p className="font-semibold">{currentItem?.materialName}</p>
             </div>
             <div>
                <p className="text-gray-500">Lot No.</p>
                <p className="font-mono">{currentItem?.lotNo}</p>
             </div>
             <div>
                <p className="text-gray-500">ยอดระบบ</p>
                <p className="font-semibold">{currentItem?.systemQty}</p>
             </div>
             <div>
                <p className="text-gray-500">ยอดนับจริง</p>
                <p className="font-bold text-blue-600 text-lg">{currentItem?.countedQty}</p>
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">สาเหตุการปรับปรุง *</label>
             <select
                className="w-full border-gray-300 rounded-md shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
             >
                <option value="" disabled>-- กรุณาเลือกสาเหตุ --</option>
                {AdjustmentReason.map(opt => (
                   <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
             </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}