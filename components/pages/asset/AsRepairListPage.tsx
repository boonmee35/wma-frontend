"use client";

import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { mockRepairHistory, RepairAction } from "@/data/mockAsset";
import page from "@/app/page";

export default function AsRepairListPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedItems, setSelectedItems] = useState<RepairAction[]>([]);

  const router = useRouter();

  const columns: Column<RepairAction>[] = [
    { header: "รหัสทรัพย์สิน", accessorKey: "assetId", width: "150px" },
    { header: "ปัญหา", accessorKey: "issue" },
    { header: "ผู้แจ้ง", accessorKey: "requester", width: "120px" },
    { header: "วันที่ซ่อม", accessorKey: "repairDate", width: "140px" },
    {
      header: "สถานะ",
      width: "140px",
      render: (row) => {
        const statusColor = {
          "รอดำเนินการ": "bg-gray-100 border-gray-300 text-gray-700",
          "กำลังซ่อม": "bg-yellow-50 border-yellow-300 text-yellow-700",
          "ซ่อมเสร็จแล้ว": "bg-green-50 border-green-300 text-green-700",
        }[row.status];

        return (
          <span className={`px-2 py-1 rounded text-xs border font-medium ${statusColor}`}>
            {row.status}
          </span>
        );
      },
    },
    {
      header: "จัดการ",
      width: "80px",
      align: "center",
      render: (row) => (
        <button
          onClick={() => router.push(`/asset/repair/${row.id}`)}
          className="p-1.5 bg-gray-100 rounded hover:bg-blue-100"
        >
          <Eye size={16} />
        </button>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="ประวัติการซ่อมบำรุงทรัพย์สิน"
    >
      <DataTable
        columns={columns}
        data={mockRepairHistory}
        keyExtractor={(item) => item.id}
        enableSelection
        onSelectionChange={(items) => setSelectedItems(items)}
        enableSearch
        searchPlaceholder="ค้นหาปัญหา / รหัสทรัพย์สิน..."
        pagination={{
            currentPage,
            totalPages: 5,
            totalItems: mockRepairHistory.length,
            itemsPerPage: 10,
            onPageChange: (page) => setCurrentPage(page),
        }}
      />
    </PageContentLayout>
  );
}
