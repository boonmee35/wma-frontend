"use client";
import React from "react";
import Link from "next/link";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Trash2 } from "lucide-react";
import { mockTors } from "@/data/mockTors";
import { mockProjects } from "@/data/mockProjects";
import { formatCurrency } from "../Consider/ConsiderationList";

export default function TorListPage() {
  // Join data to get project name
  const data = mockTors.map((tor) => {
    const project = mockProjects.find((p) => p.id === Number(tor.projectId));
    return {
      ...tor,
      projectName: project ? project.projectName : "ไม่พบโครงการ",
      projectCode: project ? project.projectCode : "-",
    };
  });

  const columns: Column<(typeof data)[0]>[] = [
    {
      header: "รหัสโครงการ",
      accessorKey: "projectCode",
      className: "font-medium",
    },
    { header: "ชื่อโครงการ", accessorKey: "projectName", width: "45%" },
    {
      header: "ราคากลาง (บาท)",
      accessorKey: "medianPriceTotal",
      align: "right",
      render: (row) => formatCurrency(Number(row.medianPriceTotal)),
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/tor/edit/${row.id}`} passHref>
            <ActionBtn variant="ghost" size="sm" icon={<Edit size={16} />} title="แก้ไข" />
          </Link>
          <ActionBtn
            variant="ghost"
            size="sm"
            icon={<Trash2 size={16} />}
            title="ลบ"
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={() => alert(`ต้องการลบ TOR ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="รายการร่างข้อกำหนด (TOR) และราคากลาง"
      actions={
        <ActionBtn href="/procurement/tor/create" variant="primary" icon={<Plus size={16} />}>
          สร้าง TOR ใหม่
        </ActionBtn>
      }
    >
      <DataTable columns={columns} data={data} keyExtractor={(row) => row.id} enableSearch />
    </PageContentLayout>
  );
}