"use client";
import React from "react";
import Link from "next/link";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Trash2 } from "lucide-react";
import { mockAnnouncements, Announcement } from "@/data/mockAnnouncements";

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("th-TH", { dateStyle: "medium" });

export default function AnnouncementList() {
  const columns: Column<Announcement>[] = [
    {
      header: "เลขที่ประกาศ",
      accessorKey: "announcementNo",
      className: "font-bold text-[#003B71]",
      width: "15%",
    },
    {
      header: "วันที่ประกาศ",
      accessorKey: "announcementDate",
      render: (r) => formatDate(r.announcementDate),
      align: "center",
      width: "15%",
    },
    { header: "เรื่อง (โครงการ)", accessorKey: "projectName", width: "40%" },
    { header: "วิธีจัดหา", accessorKey: "method", align: "center" },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex justify-center gap-2">
          <Link href={`/procurement/announcement/edit/${row.id}`} passHref>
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
            onClick={() => alert(`ต้องการลบประกาศ ID: ${row.id} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];
  return (
    <PageContentLayout
      title="5. ประกาศเชิญชวน (Announcement)"
      actions={
        <ActionBtn
          href="/procurement/announcement/create"
          variant="primary"
          icon={<Plus size={16} />}
        >
          สร้างประกาศ
        </ActionBtn>
      }
    >
      <DataTable
        columns={columns}
        data={mockAnnouncements}
        keyExtractor={(i) => i.id}
        enableSearch
        searchPlaceholder="ค้นหาเลขที่ประกาศ หรือ เรื่อง..."
      />
    </PageContentLayout>
  );
}
