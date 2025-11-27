"use client";

import React from "react";
import { useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import DataTable, { Column } from "@/components/tables/DataTable";
import ActionButton from "@/components/buttons/ActionBtn"; // ตรวจสอบ path ให้ตรงกับโปรเจคจริง
import { mockMaterials, mockInventoryLots, MaterialMaster } from "@/data/mockInventory";
import { Edit, Plus, Trash2, Box } from "lucide-react";

// --- Types ---
interface InventoryDisplay {
  id: string;
  fullCode: string;
  name: string;
  category: MaterialMaster["category"];
  baseUnit: string;
  minStock: number;
  maxStock: number;
  currentStock: number;
  status: "NORMAL" | "LOW" | "HIGH" | "OUT_OF_STOCK";
}

// --- Logic Process Data ---
const inventoryData: InventoryDisplay[] = mockMaterials.map((material) => {
  const lotsForMaterial = mockInventoryLots.filter((lot) => lot.materialId === material.id);
  const currentStock = lotsForMaterial.reduce((sum, lot) => sum + lot.currentQty, 0);

  let status: InventoryDisplay["status"] = "NORMAL";
  if (currentStock <= 0) status = "OUT_OF_STOCK";
  else if (currentStock <= material.minStock) status = "LOW"; // ใช้ <= เพื่อเตือนเมื่อแตะเส้น Min
  else if (currentStock > material.maxStock) status = "HIGH";

  return {
    id: material.id,
    fullCode: material.fullCode,
    name: material.name,
    category: material.category,
    baseUnit: material.baseUnit,
    minStock: material.minStock,
    maxStock: material.maxStock,
    currentStock: currentStock,
    status: status,
  };
});

// --- Badges Helper ---
const categoryDisplay: Record<string, { name: string; className: string }> = {
  CHEMICAL: { name: "เคมีภัณฑ์", className: "bg-blue-100 text-blue-800" },
  LAB: { name: "ห้องปฏิบัติการ", className: "bg-purple-100 text-purple-800" },
  PPE: { name: "ความปลอดภัย", className: "bg-orange-100 text-orange-800" },
  SPARE_PART: { name: "อะไหล่", className: "bg-slate-100 text-slate-800" },
  GENERAL: { name: "ทั่วไป", className: "bg-gray-100 text-gray-800" },
};

const statusDisplay: Record<InventoryDisplay["status"], { label: string; className: string }> = {
  NORMAL: { label: "ปกติ", className: "bg-green-100 text-green-700 border-green-200" },
  LOW: { label: "ต่ำกว่าเกณฑ์", className: "bg-red-100 text-red-700 border-red-200" },
  HIGH: { label: "สูงกว่าเกณฑ์", className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  OUT_OF_STOCK: { label: "สินค้าหมด", className: "bg-gray-200 text-gray-600 border-gray-300" },
};

// --- Component ---
export default function InventoryList() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(inventoryData.length / itemsPerPage);

  const columns: Column<InventoryDisplay>[] = [
    { header: "รหัสพัสดุ", accessorKey: "fullCode", width: "140px"},
    { header: "ชื่อพัสดุ", accessorKey: "name", width: "300px" },
    {
      header: "หมวดหมู่",
      accessorKey: "category",
      width: "150px",
      render: (row) => {
        const cat = categoryDisplay[row.category] || categoryDisplay.GENERAL;
        return <span className={`px-2 py-0.5 text-xs rounded-full ${cat.className}`}>{cat.name}</span>;
      },
    },
    { header: "คงเหลือ", accessorKey: "currentStock", align: "center", width: "100px"},
    { header: "หน่วย", accessorKey: "baseUnit", align: "left", width: "80px"},
    {
      header: "สถานะ",
      accessorKey: "status",
      align: "center",
      width: "130px",
      render: (row) => {
        const st = statusDisplay[row.status];
        return <span className={`px-2 py-0.5 text-xs border rounded-md font-medium ${st.className}`}>{st.label}</span>;
      },
    },
    {
      header: "จัดการ",
      align: "center",
      width: "120px",
      render: (row) => (
        <div className="flex justify-center gap-1">
          <ActionButton variant="ghost" size="sm" icon={<Edit size={16} />} title="แก้ไข" onClick={() => router.push(`/inventory/item/edit/${row.id}`)} />
          <ActionButton variant="ghost" size="sm" icon={<Trash2 size={16} />} className="text-red-500 hover:bg-red-50 hover:text-red-600" title="ลบ" onClick={() => alert(`ลบ ${row.name}?`)} />
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <PageContentLayout
        title="ทะเบียนวัสดุคงคลัง"
        // subtitle={`รายการทั้งหมด ${inventoryData.length} รายการ`}
        actions={
          <ActionButton variant="primary" icon={<Plus size={18} />} onClick={() => router.push("/inventory/item/create")}>
            เพิ่มรายการใหม่
          </ActionButton>
        }
      >
        <DataTable
          columns={columns}
          data={inventoryData}
          keyExtractor={(item) => item.id}
          enableSearch
          searchPlaceholder="ค้นหา รหัส, ชื่อพัสดุ..."
          pagination={{ currentPage, totalPages, onPageChange: setCurrentPage, totalItems: inventoryData.length, itemsPerPage }}
        />
      </PageContentLayout>
    </div>
  );
}