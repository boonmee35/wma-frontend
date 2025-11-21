"use client";
import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Trash2 } from "lucide-react";

interface PurchaseRequest {
  id: string;
  date: string;
  subject: string;
  budget: number;
  status: string;
}

const allData: PurchaseRequest[] = [
  {
    id: "PR-67-001",
    date: "20/11/67",
    subject: "จัดซื้อกระดาษ A4",
    budget: 5000,
    status: "Draft",
  },
  {
    id: "PR-67-002",
    date: "21/11/67",
    subject: "จ้างเหมาซ่อมแอร์",
    budget: 12000,
    status: "Pending",
  },
  {
    id: "PR-67-003",
    date: "22/11/67",
    subject: "จัดซื้อหมึกพิมพ์",
    budget: 45000,
    status: "Approved",
  },
];

export default function PrListPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItems, setSelectedItems] = useState<PurchaseRequest[]>([]);

  // 1. Define Columns พร้อม Width และ Align
  const columns: Column<PurchaseRequest>[] = [
    {
      header: "เลขที่เอกสาร",
      accessorKey: "id",
      width: "150px", // กำหนดความกว้าง
      className: "font-bold text-[#003B71]",
    },
    {
      header: "วันที่",
      accessorKey: "date",
      align: "center",
      width: "120px",
    },
    {
      header: "เรื่อง",
      accessorKey: "subject",
      // ไม่กำหนด width = auto (ยืดเต็มที่)
    },
    {
      header: "งบประมาณ",
      accessorKey: "budget",
      align: "right",
      width: "150px",
      render: (row) => <span>{row.budget.toLocaleString()}</span>,
    },
    {
      header: "สถานะ",
      align: "center",
      width: "120px",
      render: (row) => (
        <span
          className={`px-2 py-1 rounded text-xs border ${
            row.status === "Approved"
              ? "bg-green-50 border-green-200 text-green-700"
              : "bg-gray-50 border-gray-200 text-gray-700"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "จัดการ",
      align: "center",
      width: "100px",
      render: () => (
        <div className="flex justify-center gap-2">
          <button className="text-gray-400 hover:text-blue-600">
            <Edit size={16} />
          </button>
          <button className="text-gray-400 hover:text-red-600">
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title="รายการคำขอจัดซื้อ/จัดจ้าง"
        actions={
          <ActionButton variant="primary" icon={<Plus size={16} />}>
            สร้างใหม่
          </ActionButton>
        }
      >
        {/* --- DataTable Usage --- */}
        <DataTable
          columns={columns}
          data={allData}
          keyExtractor={(item) => item.id}
          // 1. เปิดใช้งาน Checkbox
          enableSelection
          onSelectionChange={(items) => setSelectedItems(items)}
          // 2. เปิดใช้งาน Search Bar
          enableSearch
          searchPlaceholder="ค้นหาเลขที่เอกสาร หรือ เรื่อง..."
          // 3. ใส่ Pagination เข้าไปข้างในเลย
          pagination={{
            currentPage: currentPage,
            totalPages: 5,
            totalItems: 48,
            itemsPerPage: 10,
            onPageChange: (page) => setCurrentPage(page),
          }}
        />

        {/* Debug Selection */}
        {selectedItems.length > 0 && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
            เลือกอยู่ {selectedItems.length} รายการ:{" "}
            {selectedItems.map((i) => i.id).join(", ")}
          </div>
        )}
      </PageContentLayout>
    </div>
  );
}
