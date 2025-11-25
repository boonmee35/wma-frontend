"use client";
import React from "react";
import Link from "next/link";
import PageContentLayout from "@/components/layout/PageContentLayout";
import DataTable, { Column } from "@/components/tables/DataTable";
import { FileSignature, CheckSquare, Plus, Edit, Trash2 } from "lucide-react";
import { mockContractData, Contract } from "@/data/mockContract";
import ActionBtn from "@/components/buttons/ActionBtn";

export default function ContractList() {
  const columns: Column<Contract>[] = [
    {
      header: "เลขที่สัญญา",
      accessorKey: "contractNo",
      className: "font-bold text-[#003B71]",
    },
    {
      header: "วันที่ลงนาม",
      accessorKey: "contractDate",
      align: "center",
      render: (r) => new Date(r.contractDate).toLocaleDateString("th-TH"),
    },
    { header: "คู่สัญญา", accessorKey: "supplierName", width: "35%" },
    {
      header: "ความคืบหน้า",
      accessorKey: "installments",
      align: "center",
      className: "text-blue-600 font-medium",
      render: (r) => `0/${r.installments.length} งวด`,
    },
    {
      header: "จัดการ",
      align: "center",
      render: (row) => (
        <div className="flex gap-2 justify-center">
          <ActionBtn
            href={`/procurement/contract/edit/${row.contractNo}`}
            variant="ghost"
            size="sm"
            icon={<Edit size={16} />}
            title="แก้ไขสัญญา"
          />
          <ActionBtn
            variant="ghost"
            size="sm"
            icon={<Trash2 size={16} />}
            title="ลบ"
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={() => alert(`ต้องการลบผลพิจารณา ID: ${row.contractNo} หรือไม่?`)}
          />
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="10. บริหารสัญญาและตรวจรับ (Contract & Inspection)"
      actions={
        <ActionBtn
          href="/procurement/contract/create"
          variant="primary"
          icon={<Plus size={16} />}
        >
          ลงทะเบียนสัญญา
        </ActionBtn>
      }
    >
      <DataTable
        columns={columns}
        data={mockContractData}
        keyExtractor={(i) => i.contractNo}
        enableSearch
        searchPlaceholder="ค้นหาเลขที่สัญญา..."
      />
    </PageContentLayout>
  );
}
