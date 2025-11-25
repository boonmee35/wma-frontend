"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Link from "next/link";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Printer, Mail, Edit, Trash2 } from "lucide-react";
import { mockPoData, PurchaseOrder } from "@/data/mockPo";
import ActionBtn from "@/components/buttons/ActionBtn";

export default function PoList() {
  const columns: Column<PurchaseOrder>[] = [
    {
      header: "เลขที่ PO",
      accessorKey: "poNo",
      className: "font-bold text-[#003B71]",
    },
    {
      header: "วันที่",
      accessorKey: "poDate",
      align: "center",
      render: (r) => new Date(r.poDate).toLocaleDateString("th-TH"),
    },
    { header: "อ้างอิงผลพิจารณา", accessorKey: "refConsiderationId" },
    {
      header: "ผู้ขาย",
      accessorKey: "vendor",
      width: "30%",
      render: (r) => r.vendor.name,
    },
    {
      header: "ยอดรวมสุทธิ",
      accessorKey: "grandTotal",
      align: "right",
      render: (r) =>
        r.grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/po/bill/${row.poNo}`} passHref>
            <ActionButton
              variant="ghost"
              size="sm"
              icon={<Printer size={16} />}
              title="พิมพ์"
            />
          </Link>
          <Link href={`/procurement/po/edit/${row.poNo}`} passHref>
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
            onClick={() => alert(`ต้องการลบผลพิจารณา ID: ${row.poNo} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="9. ใบสั่งซื้อ/สั่งจ้าง (Purchase Order)"
      actions={
        <Link href="/procurement/po/create" passHref>
          <ActionButton variant="primary" icon={<Plus size={16} />}>
            สร้างใบสั่งซื้อ
          </ActionButton>
        </Link>
      }
    >
      <DataTable
        columns={columns}
        data={mockPoData}
        keyExtractor={(i) => i.poNo}
        enableSearch
        searchPlaceholder="ค้นหา PO หรือ ผู้ขาย..."
      />
    </PageContentLayout>
  );
}
