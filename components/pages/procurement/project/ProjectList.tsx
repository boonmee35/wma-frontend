"use client";
import React from "react";
import Link from "next/link";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Trash2 } from "lucide-react";
import { mockProjects, Project } from "@/data/mockProjects";

export default function ProjectList() {
  const columns: Column<Project>[] = [
    {
      header: "รหัสโครงการ",
      accessorKey: "projectCode",
      className: "font-bold text-[#003B71]",
      width: "15%",
    },
    { header: "ชื่อโครงการ", accessorKey: "projectName", width: "40%" },
    {
      header: "วงเงินสัญญา (บาท)",
      accessorKey: "contractAmount",
      align: "right",
      render: (r) =>
        r.contractAmount.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/project/edit/${row.id}`} passHref>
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
            onClick={() => alert(`ต้องการลบโครงการ ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="3. สร้างและบริหารโครงการ (Project Management)"
      actions={
        <ActionBtn
          href="/procurement/project/create"
          variant="primary"
          icon={<Plus size={16} />}
        >
          เพิ่มโครงการใหม่
        </ActionBtn>
      }
    >
      <DataTable
        columns={columns}
        data={mockProjects}
        keyExtractor={(i) => i.id}
        enableSearch
        searchPlaceholder="ค้นหาโครงการ..."
      />
    </PageContentLayout>
  );
}
