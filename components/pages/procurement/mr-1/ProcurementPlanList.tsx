"use client";
import React from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Calendar, FileText } from "lucide-react";

export default function ProcurementPlanList() {
  const data = [
    { item: "เครื่องคอมพิวเตอร์ (10 เครื่อง)", type: "ครุภัณฑ์", method: "e-Bidding", month: "ม.ค. 68" },
    { item: "กระดาษ A4 (100 รีม)", type: "วัสดุ", method: "เฉพาะเจาะจง", month: "ก.พ. 68" },
    { item: "จ้างเหมาทำความสะอาด", type: "บริการ", method: "e-Bidding", month: "มี.ค. 68" },
  ];

  const columns: Column<any>[] = [
    { header: "รายการตามแผน", accessorKey: "item", className: "font-medium" },
    { header: "ประเภท", accessorKey: "type", align: "center" },
    { header: "วิธีจัดหา", accessorKey: "method", align: "center" },
    { header: "คาดว่าจะซื้อ (เดือน)", accessorKey: "month", align: "center" },
    { header: "จัดการ", align: "center", render: () => (
       <div className="flex justify-center gap-2">
          <ActionButton variant="ghost" size="sm" icon={<FileText size={16}/>} />
          <ActionButton variant="ghost" size="sm" icon={<Calendar size={16}/>} title="ดู Timeline" />
       </div>
    )}
  ];

  return (
    <PageContentLayout 
      title="2. แผนจัดซื้อจัดจ้างประจำปี (Annual Plan)" 
      actions={<ActionButton variant="primary" icon={<Plus size={16}/>}>เพิ่มแผนงาน</ActionButton>}
    >
      <DataTable columns={columns} data={data} keyExtractor={i=>i.item} enableSearch searchPlaceholder="ค้นหาแผนงาน..." />
    </PageContentLayout>
  );
}