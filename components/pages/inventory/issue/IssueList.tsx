"use client";

import React from "react";
import { useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import DataTable, { Column } from "@/components/tables/DataTable";
import ActionButton from "@/components/buttons/ActionBtn";
import { mockTransactions, mockMaterials, mockWarehouses, TransactionType } from "@/data/mockInventory";
import { Plus, Eye } from "lucide-react";

interface IssueDisplay {
  id: string;
  docRefNo: string;
  date: string;
  materialName: string;
  qty: number;
  unit: string;
  department?: string;
  type: TransactionType;
}

const typeDisplay: Record<string, { name: string; className: string }> = {
  ISSUE_REQ: { name: "เบิกใช้งาน", className: "bg-orange-100 text-orange-800" },
  ISSUE_TRANSFER: { name: "โอนออก", className: "bg-yellow-100 text-yellow-800" },
  ISSUE_EXPIRE: { name: "ตัดจำหน่าย", className: "bg-red-100 text-red-800" },
};

const displayData: IssueDisplay[] = mockTransactions
  .filter((tx) => tx.type.startsWith("ISSUE_"))
  .map((tx) => ({
    id: tx.id,
    docRefNo: tx.docRefNo,
    date: tx.date,
    materialName: mockMaterials.find((m) => m.id === tx.materialId)?.name || "N/A",
    qty: Math.abs(tx.qty), // แสดงเป็นจำนวนบวกเสมอ
    unit: tx.unit,
    department: tx.departmentCode || "-",
    type: tx.type,
  }))
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export default function IssueList() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(displayData.length / itemsPerPage);

  const columns: Column<IssueDisplay>[] = [
    { header: "วันที่", accessorKey: "date", width: "150px", render: (row) => <span className="text-gray-600">{row.date}</span> },
    { header: "เลขที่เอกสาร", accessorKey: "docRefNo", width: "160px"},
    {
      header: "ประเภท",
      accessorKey: "type",
      width: "150px",
      render: (row) => {
        const type = typeDisplay[row.type];
        return type ? <span className={`px-2 py-1 text-xs rounded-full ${type.className}`}>{type.name}</span> : <span>-</span>;
      },
    },
    { header: "รายการ", accessorKey: "materialName", width: "300px" },
    { header: "หน่วยงาน", accessorKey: "department", width: "150px"},
    { header: "จำนวน", accessorKey: "qty", align: "right", width: "100px", className: "font-bold text-red-600" }, // จ่ายออกสีแดง
    { header: "หน่วย", accessorKey: "unit", align: "left", width: "80px" },
    {
      header: "ตรวจสอบ",
      align: "center",
      width: "80px",
      render: (row) => <ActionButton variant="ghost" size="sm" icon={<Eye size={18} className="text-gray-500" />} onClick={() => alert(`View: ${row.docRefNo}`)} />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <PageContentLayout
        title="ประวัติการจ่ายวัสดุ"
        actions={
          <ActionButton variant="primary" icon={<Plus size={18} />} onClick={() => router.push("/inventory/issue/create")}>
            บันทึกการจ่าย
          </ActionButton>
        }
      >
        <DataTable
          columns={columns}
          data={displayData}
          keyExtractor={(item) => item.id}
          enableSearch
          searchPlaceholder="ค้นหา..."
          pagination={{ currentPage, totalPages, onPageChange: setCurrentPage, totalItems: displayData.length, itemsPerPage }}
        />
      </PageContentLayout>
    </div>
  );
}