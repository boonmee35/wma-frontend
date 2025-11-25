"use client";

import React, { useState, useMemo } from "react";
import { mockAssets, mockBorrowHistory, mockRepairHistory, mockTransferHistory, mockDisposalHistory, Asset, BorrowAction, RepairAction, TransferAction, DisposalAction} from '@/data/mockAsset';
import PageContentLayout from "@/components/layout/PageContentLayout";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ActionBtn from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import Badge from "@/components/ui/badge/Badge";
import { Download } from "lucide-react";

// --- Reusable Badge for Status ---
const StatusBadge = ({ status, colorMap }: { status: string; colorMap: any }) => {
  const color = colorMap[status] || 'light';
  return <Badge color={color} variant="light" size="sm">{status}</Badge>;
};

// --- Report Components using DataTable ---

const RegistryReport = ({ assets }: { assets: Asset[] }) => {
  const columns: Column<Asset>[] = useMemo(() => [
    { header: "รหัส", accessorKey: "id", width: "150px" },
    { header: "ชื่อทรัพย์สิน", accessorKey: "name" },
    { header: "หมวดหมู่", accessorKey: "category" },
    { header: "สถานที่", render: (row) => `${row.location} (${row.department})` },
    { header: "วันที่ได้มา", accessorKey: "receiveDate", align: 'center' },
    { header: "มูลค่า", render: (row) => row.value.toLocaleString(), align: 'right' },
    {
      header: "สถานะ",
      align: 'center',
      render: (row) => (
        <StatusBadge 
          status={row.status}
          colorMap={{ 'ปกติ': 'success', 'ชำรุด': 'error', 'ซ่อมบำรุง': 'warning' }}
        />
      ),
    },
  ], []);

  return <DataTable columns={columns} data={assets} keyExtractor={(row) => row.id} />;
};

const TransferReport = () => {
    const columns: Column<TransferAction>[] = useMemo(() => [
        { header: "วันที่โอน", accessorKey: "transferDate", width: '150px' },
        { header: "รหัสทรัพย์สิน", accessorKey: "assetId", width: '150px' },
        { header: "จากแผนก", accessorKey: "fromDept" },
        { header: "ไปยังแผนก", accessorKey: "toDept" },
        { header: "ผู้อนุมัติ", accessorKey: "approvedBy" },
        { header: "หมายเหตุ", accessorKey: "note" },
    ], []);

    return <DataTable columns={columns} data={mockTransferHistory} keyExtractor={(row) => row.id} />;
};

const RepairReport = () => {
    const columns: Column<RepairAction>[] = useMemo(() => [
        { header: "วันที่แจ้ง/ซ่อม", accessorKey: "repairDate", width: '150px' },
        { header: "รหัสทรัพย์สิน", accessorKey: "assetId", width: '150px' },
        { header: "อาการเสีย", accessorKey: "issue" },
        { header: "ผู้แจ้ง", accessorKey: "requester" },
        { header: "ค่าใช้จ่าย", render: (row) => row.cost ? row.cost.toLocaleString() : "-", align: 'right' },
        {
          header: "สถานะ",
          align: 'center',
          render: (row) => (
            <StatusBadge 
              status={row.status}
              colorMap={{ 'ซ่อมเสร็จแล้ว': 'success', 'กำลังซ่อม': 'warning', 'แจ้งซ่อม': 'info' }}
            />
          ),
        },
    ], []);
    
    return <DataTable columns={columns} data={mockRepairHistory} keyExtractor={(row) => row.id} />;
};

const DisposalReport = () => {
    const columns: Column<DisposalAction>[] = useMemo(() => [
        { header: "วันที่ตัดจำหน่าย", accessorKey: "disposalDate", width: '150px' },
        { header: "รหัสทรัพย์สิน", accessorKey: "assetId", width: '150px' },
        { header: "เหตุผล", accessorKey: "reason" },
        { header: "ราคาขายออก", render: (row) => row.salePrice ? row.salePrice.toLocaleString() : "-", align: 'right' },
        { header: "ผู้อนุมัติ", accessorKey: "approvedBy" },
    ], []);

    return <DataTable columns={columns} data={mockDisposalHistory} keyExtractor={(row) => row.id} />;
};

// Main Page Component
export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<'registry' | 'transfer' | 'repair' | 'disposal'>('registry');

  const tabs = [
    { id: 'registry', label: 'ทะเบียนสินทรัพย์ถาวร' },
    { id: 'transfer', label: 'รายงานการโอนย้าย' },
    { id: 'repair', label: 'สรุปการซ่อมบำรุง' },
    { id: 'disposal', label: 'การตัดจำหน่ายสินทรัพย์' },
  ];

  return (
    <PageContentLayout title="รายงานสารสนเทศทรัพย์สิน">
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-4 mb-6">
        <ActionBtn 
          variant="primary" 
          onClick={() => window.print()}
          icon={<Download size={16} />}
        >
          พิมพ์หรือดาวน์โหลด
        </ActionBtn>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 mb-5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none ${
              activeTab === tab.id 
                ? 'border-b-2 border-blue-600 text-blue-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Report Content */}
      <div className="mt-0">
        {activeTab === 'registry' && <RegistryReport assets={mockAssets} />}
        {activeTab === 'transfer' && <TransferReport />}
        {activeTab === 'repair' && <RepairReport />}
        {activeTab === 'disposal' && <DisposalReport />}
      </div>
    </PageContentLayout>
  );
}