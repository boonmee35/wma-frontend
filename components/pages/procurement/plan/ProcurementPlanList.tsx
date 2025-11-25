"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable"; // ตรวจสอบว่า import ถูกต้อง
import { Plus, Edit, Trash2 } from "lucide-react";
import { mockPlans, ProcurementPlan } from "@/data/mockPlans";
import Link from "next/link";

export default function ProcurementPlanList() {
  const columns: Column<ProcurementPlan>[] = [
    {
      header: "ชื่อโครงการ/แผนงาน",
      accessorKey: "projectName",
      width: "40%",
    },
    {
      header: "วิธีการจัดหา",
      accessorKey: "method",
      align: "center",
    },
    {
      header: "ปีงบประมาณ",
      accessorKey: "fiscalYear",
      align: "center",
    },
    {
      header: "วงเงิน (บาท)",
      accessorKey: "amount",
      align: "right",
      render: (row) =>
        row.amount.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/plan/edit/${row.id}`} passHref>
            <ActionButton
              variant="ghost"
              size="sm"
              icon={<Edit size={16} />}
              title="แก้ไข"
            />
          </Link>
          <ActionButton
            variant="ghost"
            size="sm"
            icon={<Trash2 size={16} />}
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
            title="ลบ"
            onClick={() => alert(`ต้องการลบแผน ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="รายการแผนจัดซื้อจัดจ้างประจำปี"
      actions={
        <Link href="/procurement/plan/create" passHref>
          <ActionButton variant="primary" icon={<Plus size={16} />}>
            สร้างแผนใหม่
          </ActionButton>
        </Link>
      }
    >
      <DataTable
        columns={columns}
        data={mockPlans}
        keyExtractor={(row) => row.id}
        enableSearch
        searchPlaceholder="ค้นหาแผนงาน..."
      />
    </PageContentLayout>
  );
}
