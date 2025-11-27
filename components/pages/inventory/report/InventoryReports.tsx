"use client";

import React, { useState, useMemo } from "react";
import { 
  mockMaterials, 
  mockInventoryLots, 
  mockTransactions, 
  mockWarehouses
} from "@/data/mockInventory";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import Badge from "@/components/ui/badge/Badge"; 
import { Download, Printer } from "lucide-react";

// --- Helpers ---
const formatDateTH = (dateString: string) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleDateString("th-TH", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
};

const formatNumber = (num: number) => num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// --- 1. รายงานความเคลื่อนไหว (Transaction Report) ---
const TransactionReport = () => {
  // รวมข้อมูล Transaction กับ Master Data เพื่อให้แสดงชื่อได้
  const data = useMemo(() => {
    return mockTransactions.map(tx => {
      const material = mockMaterials.find(m => m.id === tx.materialId);
      const warehouse = mockWarehouses.find(w => w.id === tx.warehouseId);
      return {
        ...tx,
        materialName: material?.name || "Unknow",
        warehouseName: warehouse?.name || "Unknow",
      };
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  const columns: Column<typeof data[0]>[] = [
    { header: "วันที่", accessorKey: "date", width: "110px", render: (row) => formatDateTH(row.date) },
    { header: "เลขที่เอกสาร", accessorKey: "docRefNo", width: "130px", className: "font-medium text-blue-600" },
    { 
      header: "ประเภท", 
      accessorKey: "type",
      width: "150px",
      render: (row) => {
        const isReceive = row.type.startsWith('RECEIPT');
        return (
          <Badge color={isReceive ? 'success' : 'warning'} variant="light">
            {isReceive ? 'รับเข้า' : 'จ่ายออก'} ({row.type.split('_')[1]})
          </Badge>
        );
      }
    },
    { header: "รายการวัสดุ", accessorKey: "materialName" },
    { header: "คลัง", accessorKey: "warehouseName", width: "120px" },
    { 
      header: "จำนวน", 
      accessorKey: "qty", 
      align: "right", 
      width: "100px",
      render: (row) => (
        <span className={row.qty > 0 ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
          {row.qty > 0 ? "+" : ""}{row.qty}
        </span>
      )
    },
    { header: "หน่วย", accessorKey: "unit", width: "80px" },
  ];

  return <DataTable columns={columns} data={data} keyExtractor={(row) => row.id} enableSearch searchPlaceholder="ค้นหาเลขที่เอกสาร, ชื่อวัสดุ..." />;
};

// --- 2. รายงานคงเหลือและมูลค่า (Inventory Valuation) ---
const InventoryValuationReport = () => {
  const data = useMemo(() => {
    return mockMaterials.map(mat => {
      // หา Lot ทั้งหมดของสินค้านี้
      const lots = mockInventoryLots.filter(l => l.materialId === mat.id);
      
      // คำนวณยอดรวม
      const totalQty = lots.reduce((sum, lot) => sum + lot.currentQty, 0);
      
      // คำนวณมูลค่ารวม (Qty * Cost ของแต่ละ Lot)
      const totalValue = lots.reduce((sum, lot) => sum + (lot.currentQty * lot.costPerUnit), 0);
      
      // หาต้นทุนเฉลี่ย (Average Cost)
      const avgCost = totalQty > 0 ? totalValue / totalQty : 0;

      return {
        ...mat,
        totalQty,
        totalValue,
        avgCost
      };
    }).filter(item => item.isActive); // เอาเฉพาะที่ใช้งานอยู่
  }, []);

  const columns: Column<typeof data[0]>[] = [
    { header: "รหัส", accessorKey: "fullCode", width: "120px" },
    { header: "ชื่อวัสดุ", accessorKey: "name" },
    { header: "หมวดหมู่", accessorKey: "category", width: "120px" },
    { header: "คงเหลือ", accessorKey: "totalQty", align: "center", width: "100px", className: "font-bold" },
    { header: "หน่วย", accessorKey: "baseUnit", width: "80px" },
    { header: "ต้นทุนเฉลี่ย", accessorKey: "avgCost", align: "right", width: "120px", render: (row) => formatNumber(row.avgCost) },
    { header: "มูลค่ารวม (บาท)", accessorKey: "totalValue", align: "right", width: "150px", className: "font-bold text-slate-700", render: (row) => formatNumber(row.totalValue) },
  ];

  // คำนวณ Grand Total
  const grandTotalValue = data.reduce((sum, item) => sum + item.totalValue, 0);

  return (
    <div className="space-y-4">
       <div className="flex justify-end bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="text-right">
             <span className="text-sm text-slate-500 block">มูลค่าคลังสินค้ารวมทั้งสิ้น</span>
             <span className="text-2xl font-bold text-blue-700">{formatNumber(grandTotalValue)} บาท</span>
          </div>
       </div>
       <DataTable columns={columns} data={data} keyExtractor={(row) => row.id} />
    </div>
  );
};

// --- 3. รายงานสินค้าใกล้หมดอายุ (Expiry Report) ---
const ExpiryReport = () => {
  const data = useMemo(() => {
    const today = new Date();
    // กรองเอาเฉพาะ Lot ที่มีวันหมดอายุ
    return mockInventoryLots
      .filter(lot => lot.expiryDate && lot.currentQty > 0)
      .map(lot => {
        const material = mockMaterials.find(m => m.id === lot.materialId);
        const expDate = new Date(lot.expiryDate!);
        // คำนวณจำนวนวันคงเหลือ (Difference in days)
        const diffTime = expDate.getTime() - today.getTime();
        const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return {
          ...lot,
          materialName: material?.name || "Unknown",
          daysLeft
        };
      })
      .sort((a, b) => a.daysLeft - b.daysLeft); // เรียงตามวันหมดอายุ (เหลือน้อยขึ้นก่อน)
  }, []);

  const columns: Column<typeof data[0]>[] = [
    { header: "รายการวัสดุ", accessorKey: "materialName" },
    { header: "Lot No.", accessorKey: "lotNo", width: "120px" },
    { header: "วันหมดอายุ", accessorKey: "expiryDate", width: "120px", render: (row) => formatDateTH(row.expiryDate!) },
    { 
       header: "สถานะ", 
       accessorKey: "daysLeft", 
       width: "140px",
       align: "center",
       render: (row) => {
         if (row.daysLeft < 0) return <Badge color="error" variant="solid">หมดอายุแล้ว</Badge>;
         if (row.daysLeft <= 90) return <Badge color="warning" variant="solid">อีก {row.daysLeft} วัน</Badge>;
         return <Badge color="success" variant="light">ปกติ ({row.daysLeft} วัน)</Badge>;
       }
    },
    { header: "คงเหลือ", accessorKey: "currentQty", align: "right", width: "100px" },
    { header: "สถานที่เก็บ", accessorKey: "locationCode", width: "120px" },
  ];

  return <DataTable columns={columns} data={data} keyExtractor={(row) => row.id} />;
};

// --- 4. รายงานจุดสั่งซื้อ (Stock Level Alerts) ---
const StockLevelReport = () => {
  const data = useMemo(() => {
    return mockMaterials.map(mat => {
      const lots = mockInventoryLots.filter(l => l.materialId === mat.id);
      const currentQty = lots.reduce((sum, lot) => sum + lot.currentQty, 0);
      
      let status: 'NORMAL' | 'LOW' | 'HIGH' | 'EMPTY' = 'NORMAL';
      if (currentQty === 0) status = 'EMPTY';
      else if (currentQty <= mat.minStock) status = 'LOW';
      else if (currentQty >= mat.maxStock) status = 'HIGH';

      return {
        ...mat,
        currentQty,
        status
      };
    }).filter(item => item.status !== 'NORMAL'); // แสดงเฉพาะตัวที่มีปัญหา
  }, []);

  const columns: Column<typeof data[0]>[] = [
    { header: "รหัส", accessorKey: "fullCode", width: "120px" },
    { header: "ชื่อวัสดุ", accessorKey: "name" },
    { header: "Min", accessorKey: "minStock", align: "center", width: "80px", className: "text-slate-400" },
    { header: "Max", accessorKey: "maxStock", align: "center", width: "80px", className: "text-slate-400" },
    { header: "คงเหลือจริง", accessorKey: "currentQty", align: "center", width: "100px", className: "font-bold" },
    { 
       header: "สถานะ", 
       accessorKey: "status", 
       align: "center",
       width: "150px",
       render: (row) => {
          if (row.status === 'EMPTY') return <Badge color="dark" variant="solid">สินค้าหมด</Badge>;
          if (row.status === 'LOW') return <Badge color="error" variant="light">ต่ำกว่าเกณฑ์</Badge>;
          if (row.status === 'HIGH') return <Badge color="warning" variant="light">สูงกว่าเกณฑ์</Badge>;
          return null;
       }
    },
    { 
        header: "แนะนำ", 
        width: "200px",
        render: (row) => {
            if (row.status === 'LOW' || row.status === 'EMPTY') 
                return <span className="text-blue-600 cursor-pointer hover:underline text-sm">สร้างใบขอซื้อ +{row.maxStock - row.currentQty}</span>;
            return <span className="text-gray-400 text-sm">-</span>;
        }
    }
  ];

  return <DataTable columns={columns} data={data} keyExtractor={(row) => row.id} />;
};


// --- Main Page Component ---
export default function InventoryReportsPage() {
  const [activeTab, setActiveTab] = useState<'valuation' | 'movement' | 'expiry' | 'stock_level'>('valuation');

  const tabs = [
    { id: 'valuation', label: 'มูลค่าคงคลัง (Valuation)' },
    { id: 'movement', label: 'ความเคลื่อนไหว (Transaction)' },
    { id: 'stock_level', label: 'แจ้งเตือนจุดสั่งซื้อ (Reorder)' },
    { id: 'expiry', label: 'สินค้าใกล้หมดอายุ (Expiry)' },
  ];

  return (
    <PageContentLayout title="รายงานสารสนเทศพัสดุ (Inventory Reports)">
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-3 mb-6">
        <ActionBtn 
          variant="secondary" 
          onClick={() => window.print()} 
          icon={<Printer size={16} />}
        >
          พิมพ์รายงาน
        </ActionBtn>
        <ActionBtn 
          variant="primary" 
          onClick={() => alert('Exporting to Excel...')} 
          icon={<Download size={16} />}
        >
          ส่งออก Excel
        </ActionBtn>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 text-sm font-medium transition-all focus:outline-none border-b-2 ${
              activeTab === tab.id 
                ? 'border-blue-600 text-blue-700 bg-blue-50/50' 
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Report Content Area */}
      <div className="animate-in fade-in duration-300">
        {activeTab === 'valuation' && <InventoryValuationReport />}
        {activeTab === 'movement' && <TransactionReport />}
        {activeTab === 'stock_level' && <StockLevelReport />}
        {activeTab === 'expiry' && <ExpiryReport />}
      </div>
    </PageContentLayout>
  );
}