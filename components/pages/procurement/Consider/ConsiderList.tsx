"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import DataTable, { Column } from "@/components/tables/DataTable";
import ActionButton from "@/components/buttons/ActionBtn";
import { Award, CheckCircle } from "lucide-react";

export default function ConsiderList() {
  const data = [
    {
      project: "จ้างพัฒนาระบบบริหารงานพัสดุ",
      winner: "บจก. ไอทีโซลูชั่น",
      price: 2950000,
    },
    {
      project: "ซื้อครุภัณฑ์คอมพิวเตอร์",
      winner: "บจก. คอมพิวเตอร์ไทย",
      price: 450000,
    },
  ];

  const columns: Column<any>[] = [
    {
      header: "โครงการ/งานจัดซื้อ",
      accessorKey: "project",
      width: "45%",
      className: "font-medium",
    },
    {
      header: "ผู้ชนะการเสนอราคา",
      accessorKey: "winner",
      className: "font-bold text-green-700 flex items-center gap-2",
      render: (r) => (
        <>
          <Award size={14} /> {r.winner}
        </>
      ),
    },
    {
      header: "ราคาที่เสนอ",
      accessorKey: "price",
      align: "right",
      render: (r) => r.price.toLocaleString(),
    },
    {
      header: "จัดการ",
      align: "center",
      render: () => (
        <ActionButton
          variant="ghost"
          size="sm"
          icon={<CheckCircle size={16} />}
          title="บันทึกผล"
        />
      ),
    },
  ];

  return (
    <PageContentLayout title="8. บันทึกผลพิจารณา (Bid Evaluation)">
      <DataTable
        columns={columns}
        data={data}
        keyExtractor={(i) => i.project}
        enableSearch
        searchPlaceholder="ค้นหาโครงการ..."
      />
    </PageContentLayout>
  );
}
