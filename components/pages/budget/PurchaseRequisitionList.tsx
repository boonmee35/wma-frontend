"use client";
import React from "react";
import { useForm } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import { Plus, Eye, FileText, Search } from "lucide-react";

export default function PurchaseRequisitionList() {
  const { control } = useForm();

  // Mock Data
  const prData = [
    {
      id: "PR-67-10-001",
      date: "20 พ.ย. 67",
      subject: "ซื้อวัสดุสำนักงาน",
      budget: 50000,
      status: "Draft",
      department: "กองพัสดุ",
    },
    {
      id: "PR-67-10-002",
      date: "21 พ.ย. 67",
      subject: "จ้างเหมาทำความสะอาด",
      budget: 1200000,
      status: "Pending",
      department: "สำนักงานเลขานุการ",
    },
    {
      id: "PR-67-10-003",
      date: "22 พ.ย. 67",
      subject: "ซื้อคอมพิวเตอร์",
      budget: 450000,
      status: "Approved",
      department: "กองเทคโนโลยี",
    },
  ];

  const columns: Column<any>[] = [
    {
      header: "เลขที่เอกสาร",
      accessorKey: "id",
      className: "font-bold text-[#003B71]",
    },
    { header: "วันที่", accessorKey: "date" },
    { header: "เรื่อง", accessorKey: "subject", width: "30%" },
    { header: "หน่วยงาน", accessorKey: "department" },
    {
      header: "งบประมาณ",
      accessorKey: "budget",
      align: "right",
      render: (r) => r.budget.toLocaleString(),
    },
    {
      header: "สถานะ",
      align: "center",
      render: (r) => (
        <span
          className={`px-2 py-1 rounded-full text-xs border ${
            r.status === "Approved"
              ? "bg-green-50 text-green-700 border-green-200"
              : r.status === "Pending"
              ? "bg-yellow-50 text-yellow-700 border-yellow-200"
              : "bg-gray-50 text-gray-600 border-gray-200"
          }`}
        >
          {r.status}
        </span>
      ),
    },
    {
      header: "จัดการ",
      align: "center",
      render: () => (
        <div className="flex justify-center gap-2">
          <ActionButton variant="ghost" size="sm" icon={<Eye size={16} />}>
            view
          </ActionButton>
        </div>
      ),
    },
  ];

  return (
    <PageContentLayout
      title="บันทึกคำขอจัดซื้อ/จัดจ้าง (Purchase Requisition)"
      actions={
        <ActionButton variant="primary" icon={<Plus size={16} />}>
          สร้างคำขอใหม่
        </ActionButton>
      }
    >
      {/* Filter Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
        <Input
          name="search"
          control={control}
          placeholder="ค้นหาเลขที่ หรือ เรื่อง..."
          rightIcon={<Search size={16} />}
        />
        <Select
          name="dept"
          control={control}
          placeholder="ทุกหน่วยงาน"
          options={[{ label: "กองพัสดุ", value: "1" }]}
        />
        <Select
          name="status"
          control={control}
          placeholder="สถานะทั้งหมด"
          options={[{ label: "รออนุมัติ", value: "pending" }]}
        />
        <ActionButton variant="secondary">ค้นหา</ActionButton>
      </div>

      <DataTable
        columns={columns}
        data={prData}
        keyExtractor={(i) => i.id}
        enableSelection
        enableSearch
        searchPlaceholder="ค้นหา..."
        pagination={{
          currentPage: 1,
          totalPages: 5,
          totalItems: 50,
          onPageChange: () => {},
        }}
      />
    </PageContentLayout>
  );
}
