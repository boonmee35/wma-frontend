"use client";

import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { mockDisposalHistory, DisposalAction } from "@/data/mockAsset";
import page from "@/app/page";

export default function AsDisListPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedItems, setSelectedItems] = useState<DisposalAction[]>([]);
  const router = useRouter();

  const columns: Column<DisposalAction>[] = [
    { header: "รหัสทรัพย์สิน", accessorKey: "assetId", width: "150px" },
    { header: "เหตุผล", accessorKey: "reason" },
    { header: "วันที่จำหน่าย", accessorKey: "disposalDate", width: "140px" },
    { header: "ผู้อนุมัติ", accessorKey: "approvedBy", width: "150px" },
    { header: "หมายเหตุ", accessorKey: "note" },
    {
      header: "จัดการ",
      width: "80px",
      align: "center",
      render: (row) => (
        <button
          onClick={() => router.push(`/asset/dispose/${row.id}`)}
          className="p-1.5 bg-gray-100 rounded hover:bg-blue-100"
        >
          <Eye size={16} />
        </button>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="ประวัติการจำหน่ายทรัพย์สิน"
    >
      <DataTable
        columns={columns}
        data={mockDisposalHistory}
        keyExtractor={(item) => item.id}
        enableSelection
        onSelectionChange={(items)=> setSelectedItems(items)}
        enableSearch
        searchPlaceholder="ค้นหาเหตุผล / รหัสทรัพย์สิน..."
        pagination={{
            currentPage,
            totalPages: 5,
            totalItems: mockDisposalHistory.length,
            itemsPerPage:10,
            onPageChange: (page) => setCurrentPage(page),
        }}
      />
    </PageContentLayout>
  );
}
