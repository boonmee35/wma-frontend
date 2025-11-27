"use client";

import React from "react";
import { useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import DataTable, { Column } from "@/components/tables/DataTable";
import ActionButton from "@/components/buttons/ActionBtn";
import { mockTransactions, mockMaterials, mockWarehouses, TransactionType } from "@/data/mockInventory";
import { Plus, Eye, FileText } from "lucide-react";

interface ReceiveDisplay {
  id: string;
  docRefNo: string;
  date: string;
  materialName: string;
  warehouseName: string;
  qty: number;
  unit: string;
  type: TransactionType;
}

const typeDisplay: Record<string, { name: string; className: string }> = {
  RECEIPT_PURCHASE: { name: "ซื้อเข้า", className: "bg-emerald-100 text-emerald-800" },
  RECEIPT_RETURN: { name: "รับคืน", className: "bg-blue-100 text-blue-800" },
  RECEIPT_DONATION: { name: "รับบริจาค", className: "bg-indigo-100 text-indigo-800" },
  RECEIPT_TRANSFER: { name: "รับโอน", className: "bg-violet-100 text-violet-800" },
};

const displayData: ReceiveDisplay[] = mockTransactions
  .filter((tx) => tx.type.startsWith("RECEIPT_"))
  .map((tx) => ({
    id: tx.id,
    docRefNo: tx.docRefNo,
    date: tx.date,
    materialName: mockMaterials.find((m) => m.id === tx.materialId)?.name || "N/A",
    warehouseName: mockWarehouses.find((w) => w.id === tx.warehouseId)?.name || "N/A",
    qty: tx.qty,
    unit: tx.unit,
    type: tx.type,
  }))
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // เรียงใหม่ไปเก่า

export default function ReceiveList() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(displayData.length / itemsPerPage);

  const columns: Column<ReceiveDisplay>[] = [
    { header: "วันที่", accessorKey: "date", width: "120px", render: (row) => <span className="text-gray-600">{row.date}</span> },
    { header: "เลขที่เอกสาร", accessorKey: "docRefNo", width: "160px" },
    {
      header: "ประเภท",
      accessorKey: "type",
      width: "120px",
      render: (row) => {
        const type = typeDisplay[row.type];
        return type ? <span className={`px-2 py-1 text-xs rounded-full ${type.className}`}>{type.name}</span> : <span>-</span>;
      },
    },
    { header: "รายการ", accessorKey: "materialName", width: "300px" },
    { header: "จำนวน", accessorKey: "qty", align: "right", width: "100px" },
    { header: "หน่วย", accessorKey: "unit", align: "left", width: "80px"},
    { header: "เข้าคลัง", accessorKey: "warehouseName", width: "150px"},
    {
      header: "ดูข้อมูล",
      align: "center",
      width: "80px",
      render: (row) => (
        <ActionButton variant="ghost" size="sm" icon={<Eye size={18} className="text-gray-500" />} onClick={() => alert(`View: ${row.docRefNo}`)} />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <PageContentLayout
        title="ประวัติการรับวัสดุ"
        actions={
          <ActionButton variant="primary" icon={<Plus size={18} />} onClick={() => router.push("/inventory/receive/create")}>
            บันทึกรับเข้า
          </ActionButton>
        }
      >
        <DataTable
          columns={columns}
          data={displayData}
          keyExtractor={(item) => item.id}
          enableSearch
          searchPlaceholder="ค้นหา เลขที่เอกสาร, รายการ..."
          pagination={{ currentPage, totalPages, onPageChange: setCurrentPage, totalItems: displayData.length, itemsPerPage }}
        />
      </PageContentLayout>
    </div>
  );
}