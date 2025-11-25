"use client";
import React from "react";
import Link from "next/link";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { UserPlus, Edit, Trash2 } from "lucide-react";
import { mockCommittees, CommitteeAppointment } from "@/data/mockCommittee";
import { mockAppoints } from "@/data/mockAppoint";

export default function CommitteeListPage() {
  // Join data to get project name
  const data = mockCommittees.map((committee) => {
    const project = mockAppoints.find((p) => p.id === Number(committee.projectId));
    return {
      ...committee,
      projectName: project ? project.projectName : "ไม่พบโครงการ",
    };
  });

  const columns: Column<(typeof data)[0]>[] = [
    {
      header: "เลขที่คำสั่ง",
      accessorKey: "orderNo",
      className: "font-medium",
      width: "15%",
    },
    { header: "ชื่อโครงการ", accessorKey: "projectName", width: "45%" },
    {
      header: "วันที่ลงนาม",
      accessorKey: "orderDate",
      align: "center",
      width: "15%",
    },
    {
      header: "จำนวนกรรมการ (คน)",
      accessorKey: "committeeMembers",
      align: "center",
      width: "15%",
      render: (row) => row.committeeMembers.length,
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/appoint/edit/${row.id}`} passHref>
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
            title="ลบ"
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={() => alert(`ต้องการลบคำสั่ง ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="4. แต่งตั้งคณะกรรมการ (Committee Appointment)"
      actions={
        <ActionButton href="/procurement/appoint/create" variant="primary" icon={<UserPlus size={16} />}>
          ตั้งคณะกรรมการ
        </ActionButton>
      }
    >
      <DataTable
        columns={columns}
        data={data}
        keyExtractor={(i) => i.id}
        enableSearch
        searchPlaceholder="ค้นหาคณะกรรมการ..."
      />
    </PageContentLayout>
  );
}
