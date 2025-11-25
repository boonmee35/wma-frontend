"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Trash2 } from "lucide-react";
import { mockBudget } from "@/data/mockBudget";
// 
export default function BudgetListPage() {
  const columns: Column<any>[] = [
    {
      header: "รายการ",
      accessorKey: "name",
    },
    { header: "ปีงบฯ", accessorKey: "year", align: "center", width: "10%" },
    { header: "ประเภทงบ", accessorKey: "type", width: "20%" },
    {
      header: "วงเงินอนุมัติ",
      accessorKey: "amount",
      align: "right",
      render: (r) => r.amount.toLocaleString(),
    },
    {
      header: "คงเหลือ",
      accessorKey: "balance",
      align: "right",
      className: "font-bold text-green-600",
      render: (r) => r.balance.toLocaleString(),
    },
    {
      header: "จัดการ",
      align: "center",
      width: "120px",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <ActionButton
            href={`/procurement/budget/edit/${row.id}`}
            variant="ghost"
            size="sm"
            icon={<Edit size={16} />}
            title="แก้ไข"
          />
          <ActionButton
            variant="ghost"
            size="sm"
            icon={<Trash2 size={16} />}
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
            title="ลบ"
            onClick={() => alert(`ต้องการลบงบประมาณ ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="1. จัดทำงบประมาณ (Budget Planning)"
      actions={
        <ActionButton
          href="/procurement/budget/create"
          variant="primary"
          icon={<Plus size={16} />}
        >
          เพิ่มงบประมาณ
        </ActionButton>
      }
    >
      <DataTable
        columns={columns}
        data={mockBudget}
        keyExtractor={(i) => i.name}
        enableSearch
        searchPlaceholder="ค้นหารายการงบ..."
      />
    </PageContentLayout>
  );
}
