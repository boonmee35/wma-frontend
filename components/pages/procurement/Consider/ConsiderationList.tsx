"use client";
import React from "react";
import Link from "next/link";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Trash2, Award } from "lucide-react";
import { mockConsiderations, Consideration } from "@/data/mockConsiderations";

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("th-TH", { dateStyle: "medium" });

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
  }).format(amount);

export default function ConsiderationList() {
  const columns: Column<Consideration>[] = [
    {
      header: "วันที่พิจารณา",
      accessorKey: "considerationDate",
      render: (r) => formatDate(r.considerationDate),
      align: "center",
      width: "12%",
    },
    {
      header: "โครงการ/งานจัดซื้อ",
      accessorKey: "projectName",
      width: "35%",
    },
    {
      header: "ผู้ชนะการเสนอราคา",
      accessorKey: "winnerName",
      width: "20%",
      className: "font-bold text-green-700 flex items-center gap-2",
      render: (r) => (
        <>
          <Award size={14} /> {r.winnerName}
        </>
      ),
    },
    {
      header: "ราคาที่ตกลงจ้าง",
      accessorKey: "winningPrice",
      render: (r) => formatCurrency(r.winningPrice),
      align: "right",
      width: "12%",
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/consider/edit/${row.id}`} passHref>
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
            onClick={() => alert(`ต้องการลบผลพิจารณา ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="6. ผลการพิจารณา (Consideration)"
      actions={
        <ActionBtn
          href="/procurement/consider/create"
          variant="primary"
          icon={<Plus size={16} />}
        >
          บันทึกผล
        </ActionBtn>
      }
    >
      <DataTable
        columns={columns}
        data={mockConsiderations}
        keyExtractor={(i) => i.id}
        enableSearch
        searchPlaceholder="ค้นหาโครงการ..."
      />
    </PageContentLayout>
  );
}
