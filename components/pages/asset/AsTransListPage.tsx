"use client";

import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { mockTransferHistory, TransferAction } from "@/data/mockAsset";
import page from "@/app/page";

export default function AsTransListPage() {
  const [currentPage, setCurrentPage] = useState(1);
    const [selectedItems, setSelectedItems] = useState<TransferAction[]>([]);

  const router = useRouter();

  const columns: Column<TransferAction>[] = [
    { header: "รหัสทรัพย์สิน", accessorKey: "assetId", width: "150px" },
    { header: "วันที่", accessorKey: "transferDate", width: "140px" },
    { header: "โอนจาก", accessorKey: "fromDept" },
    { header: "โอนไป", accessorKey: "toDept" },
    { header: "หมายเหตุ", accessorKey: "note" },
    {
      header: "จัดการ",
      width: "80px",
      align: "center",
      render: (row) => (
        <button
          onClick={() => router.push(`/asset/transfer/${row.id}`)}
          className="p-1.5 bg-gray-100 rounded hover:bg-blue-100"
        >
          <Eye size={16} />
        </button>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="ประวัติการโอนย้ายทรัพย์สิน"
    >
      <DataTable
        columns={columns}
        data={mockTransferHistory}
        keyExtractor={(item) => item.id}
        enableSelection
        onSelectionChange={(items) => setSelectedItems(items)}
        enableSearch
        searchPlaceholder="ค้นหาทรัพย์สิน / หน่วยงาน..."
        pagination={{
          currentPage,
          totalPages: 5,
          totalItems: mockTransferHistory.length,
          itemsPerPage: 10,
          onPageChange: (page) => setCurrentPage(page),
        }}
      />
    </PageContentLayout>
  );
}
