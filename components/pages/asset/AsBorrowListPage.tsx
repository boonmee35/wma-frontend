"use client";

import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { mockBorrowHistory, BorrowAction } from "@/data/mockAsset";
import page from "@/app/page";

export default function AsBorrowListPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedItems, setSelectedItems] = useState<BorrowAction[]>([]);

  const router = useRouter();

  const columns: Column<BorrowAction>[] = [
    { header: "รหัสทรัพย์สิน", accessorKey: "assetId", width: "150px" },
    { header: "ผู้ยืม", accessorKey: "borrower" },
    { header: "วันที่ยืม", accessorKey: "borrowDate", width: "140px" },
    { header: "กำหนดคืน", accessorKey: "expectedReturnDate", width: "140px" },
    { header: "วันที่คืน", accessorKey: "returnDate", width: "140px" },
    {
      header: "สถานะ",
      width: "120px",
      render: (row) => (
        <span
          className={`px-2 py-1 rounded text-xs border font-medium ${
            row.status === "กำลังยืม"
              ? "bg-blue-50 border-blue-300 text-blue-700"
              : "bg-green-50 border-green-300 text-green-700"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "จัดการ",
      width: "80px",
      align: "center",
      render: (row) => (
        <button
          onClick={() => router.push(`/asset/borrow/${row.id}`)}
          className="p-1.5 bg-gray-100 rounded hover:bg-blue-100"
        >
          <Eye size={16} />
        </button>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="ประวัติการยืม–คืนทรัพย์สิน"
      // actions={
      //           <ActionButton variant="primary" icon={<Plus size={18} />} onClick={() => router.push("/asset/berrow/create")}>
      //             บันทึกกายืม-คืน
      //           </ActionButton>
      //         }
    >
      <DataTable
        columns={columns}
        data={mockBorrowHistory}
        keyExtractor={(item) => item.id}
        enableSelection
        onSelectionChange={(items) => setSelectedItems(items)}
        enableSearch
        searchPlaceholder="ค้นหาผู้ยืม / รหัสทรัพย์สิน..."
        pagination={{
            currentPage,
            totalPages: 5,
            totalItems: mockBorrowHistory.length,
            itemsPerPage: 10,
            onPageChange: (page) => setCurrentPage(page),
        }}
      />
    </PageContentLayout>
  );
}
