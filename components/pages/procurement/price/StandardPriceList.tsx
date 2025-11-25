"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Calculator } from "lucide-react";

export default function StandardPriceList() {
  const data = [
    {
      id: "PRC-67-001",
      subject: "ราคากลางงานจ้างพัฒนาระบบ",
      method: "สืบราคาตลาด",
      price: 3000000,
      date: "10/11/67",
    },
    {
      id: "PRC-67-002",
      subject: "ราคากลางครุภัณฑ์คอมพิวเตอร์",
      method: "เกณฑ์กระทรวงฯ",
      price: 250000,
      date: "12/11/67",
    },
  ];

  const columns: Column<any>[] = [
    {
      header: "รหัสราคากลาง",
      accessorKey: "id",
      className: "font-bold text-[#003B71]",
    },
    { header: "รายการ", accessorKey: "subject", width: "35%" },
    { header: "วิธีคำนวณ", accessorKey: "method" },
    {
      header: "ราคากลาง (บาท)",
      accessorKey: "price",
      align: "right",
      render: (r) => r.price.toLocaleString(),
    },
    { header: "วันที่อนุมัติ", accessorKey: "date", align: "center" },
    {
      header: "จัดการ",
      align: "center",
      render: () => (
        <ActionButton
          variant="ghost"
          size="sm"
          icon={<Calculator size={16} />}
        >
            แก้ไข
        </ActionButton>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="จัดทำราคากลาง (Standard Price Calculation)"
      actions={
        <ActionButton variant="primary" icon={<Plus size={16} />}>
          คำนวณราคากลาง
        </ActionButton>
      }
    >
      <DataTable columns={columns} data={data} keyExtractor={(i) => i.id} />
    </PageContentLayout>
  );
}
