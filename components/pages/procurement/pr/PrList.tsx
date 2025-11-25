"use client";
import React from "react";
import Link from "next/link";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Trash2 } from "lucide-react";
import { mockPrs, PurchaseRequisition } from "@/data/mockPrs"; // Updated import path

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("th-TH", { dateStyle: "medium" });

export default function PrList() {
  const columns: Column<PurchaseRequisition>[] = [
    {
      header: "เลขที่ PR",
      accessorKey: "id",
      className: "font-bold text-[#003B71]",
      width: "15%",
    },
    {
      header: "วันที่ต้องการใช้",
      accessorKey: "useDate",
      render: (r) => formatDate(r.useDate),
      align: "center",
      width: "12%",
    },
    { header: "เรื่อง", accessorKey: "subject", width: "35%" },
    {
      header: "ยอดรวม (บาท)",
      accessorKey: "totalAmount",
      align: "right",
      render: (r) =>
        r.totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/pr/edit/${row.id}`} passHref>
            <ActionBtn
              variant="ghost"
              size="sm"
              icon={<Edit size={16} />}
              title="แก้ไข"
            />
          </Link>
          <ActionBtn
            variant="ghost"
            size="sm"
            icon={<Trash2 size={16} />}
            title="ลบ"
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={() => alert(`ต้องการลบ PR ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="6. รายการคำขอจัดซื้อ/จัดจ้าง (PR List)"
      actions={
        <ActionBtn
          href="/procurement/pr/create"
          variant="primary"
          icon={<Plus size={16} />}
        >
          สร้างคำขอ
        </ActionBtn>
      }
    >
      <DataTable
        columns={columns}
        data={mockPrs}
        keyExtractor={(i) => i.id}
        enableSearch
        searchPlaceholder="ค้นหาเลขที่เอกสาร หรือ เรื่อง..."
      />
    </PageContentLayout>
  );
}
