"use client";

import React, { useMemo } from "react"; // เพิ่ม useMemo
import { useParams, useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import { Asset, mockAssets } from "@/data/mockAsset";
import {
  ArrowLeft,
  Send,
  Wrench,
  Repeat2,
  Trash2,
  Edit,
  Box,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  ShieldCheck,
  Building2,
  Truck,
  LandPlot,
  TrendingDown // เพิ่ม Icon
} from "lucide-react";

export default function AssetDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const asset = mockAssets.find((item) => item.id === id);

  // --- Logic คำนวณค่าเสื่อมราคา (เพิ่มส่วนนี้) ---
  const depreciationData = useMemo(() => {
    if (!asset) return null;

    // 1. กรณีเป็นที่ดิน หรือไม่มีอายุการใช้งาน -> ไม่คิดค่าเสื่อม
    if (asset.mainCategory === "land" || !asset.usefulLife) {
      return { isDepreciable: false };
    }

    const cost = asset.value;
    const salvageValue = asset.salvageValue || 1;
    const usefulLifeYears = asset.usefulLife;
    const depreciableAmount = cost - salvageValue;

    // คำนวณต่อปี / ต่อวัน
    const yearlyDepreciation = depreciableAmount / usefulLifeYears;
    const dailyDepreciation = yearlyDepreciation / 365;

    // คำนวณระยะเวลา (Days Elapsed)
    const receiveDate = new Date(asset.receiveDate);
    const today = new Date();
    const timeDiff = today.getTime() - receiveDate.getTime();
    const daysElapsed = Math.max(0, Math.floor(timeDiff / (1000 * 3600 * 24)));

    // คำนวณสะสม
    let accumulatedDepreciation = dailyDepreciation * daysElapsed;
    
    // Cap ไม่ให้เกินยอดที่คิดค่าเสื่อมได้
    if (accumulatedDepreciation > depreciableAmount) {
      accumulatedDepreciation = depreciableAmount;
    }

    // มูลค่าตามบัญชี (Book Value)
    const bookValue = cost - accumulatedDepreciation;
    
    // เปอร์เซ็นต์การใช้งาน
    const usagePercent = Math.min(100, (accumulatedDepreciation / depreciableAmount) * 100);

    return {
      isDepreciable: true,
      cost,
      bookValue,
      accumulatedDepreciation,
      dailyDepreciation,
      yearlyDepreciation,
      usagePercent,
      daysElapsed
    };
  }, [asset]);
  // ---------------------------------------------

  if (!asset) {
    return <NotFoundState id={id as string} router={router} />;
  }

  // Type-safe asset
  const assetData = asset as Asset;

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-8">
      <PageContentLayout
        title="รายละเอียดทรัพย์สิน"
        actions={
          <div className="flex flex-wrap gap-2 justify-end">
            <ActionButton
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => router.push("/asset/asset")}
            >
              กลับ
            </ActionButton>
            <ActionButton
              variant="primary"
              icon={<Edit size={14} />}
              onClick={() => router.push(`/asset/${id}/edit`)}
            >
              แก้ไข
            </ActionButton>
            
            <div className="h-8 w-px bg-gray-300 mx-1 hidden md:block"></div> 

            <ActionButton
              variant="primary"
              icon={<Send size={14} />}
              onClick={() => router.push(`/asset/${id}/transfer`)}
            >
              โอนย้าย
            </ActionButton>
            <ActionButton
              variant="primary"
              icon={<Repeat2 size={14} />}
              onClick={() => router.push(`/asset/${id}/borrow`)}
            >
              ยืม-คืน
            </ActionButton>
            <ActionButton
              variant="danger"
              icon={<Wrench size={14} />}
              onClick={() => router.push(`/asset/${id}/repair`)}
            >
              แจ้งชำรุด
            </ActionButton>
            <ActionButton
              variant="danger"
              icon={<Trash2 size={14} />}
              onClick={() => router.push(`/asset/${id}/dispose`)}
            >
              จำหน่าย
            </ActionButton>
          </div>
        }
      >
        <div className="space-y-6">
          {/* --- 1. Hero Section --- */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 items-start">
            <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
               {getAssetIcon(assetData.mainCategory)}
            </div>
            
            <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
                        {assetData.id}
                    </span>
                    <StatusBadge status={assetData.status} />
                </div>
                <h1 className="text-2xl font-bold text-slate-800">{assetData.name}</h1>
                <p className="text-slate-500 text-sm">
                    {getCategoryLabel(assetData.mainCategory)} 
                    {assetData.subCategory && ` • ${assetData.subCategory}`}
                    {assetData.brand && ` • ${assetData.brand}`}
                    {assetData.model && ` • รุ่น ${assetData.model}`}
                </p>
            </div>
          </div>

          {/* --- 2. Grid Layout --- */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              
              <InfoCard title="ข้อมูลทั่วไป" icon={<FileText size={18} />}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                    <InfoItem label="ปีงบประมาณ" value={assetData.fiscalYear} />
                    <InfoItem label="Serial Number" value={assetData.serial || "-"} />
                    <InfoItem label="ยี่ห้อ" value={assetData.brand || "-"} />
                    <InfoItem label="รุ่น" value={assetData.model || "-"} />
                    <InfoItem label="ผู้ขาย/ผู้บริจาค" value={assetData.vendorName || "-"} fullWidth />
                 </div>
              </InfoCard>

              {renderSpecificFields(assetData)}

              <InfoCard title="ที่ตั้งและการดูแล" icon={<MapPin size={18} />}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <InfoItem label="หน่วยงาน" value={assetData.department} />
                     <InfoItem label="สถานที่" value={assetData.location} />
                     <div className="col-span-full pt-3 border-t border-dashed">
                         <InfoItem label="ผู้รับผิดชอบ" value={assetData.personInCharge || "-"} />
                     </div>
                 </div>
              </InfoCard>

              
                {assetData.mainCategory !== "land" && (assetData.warrantyStart || assetData.warrantyEnd) && (
                    <InfoCard title="การรับประกัน" icon={<ShieldCheck size={18} />}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InfoItem label="วันเริ่มรับประกัน" value={formatDate(assetData.warrantyStart)} />
                            <InfoItem label="วันสิ้นสุดรับประกัน" value={formatDate(assetData.warrantyEnd)} highlight />
                        </div>
                    </InfoCard>
                )}
            </div>

            {/* Right Column */}
            <div className="space-y-6 flex flex-col">
                
                <InfoCard title="ข้อมูลทางการเงิน" icon={<DollarSign size={18} />}>
                    <div className="space-y-4">
                        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                            <span className="text-sm text-slate-500 block mb-1">มูลค่าทุน (Cost)</span>
                            <span className="text-2xl font-bold text-slate-800 block">
                                ฿{assetData.value.toLocaleString()}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <InfoItem label="ราคาซาก" value={`${assetData.salvageValue?.toLocaleString() || "1"} บาท`} />
                            <InfoItem label="อายุการใช้งาน" value={`${assetData.usefulLife || "-"} ปี`} />
                        </div>
                        <div className="pt-3 border-t border-dashed">
                             <InfoItem label="แหล่งเงิน" value={assetData.budgetSource || "-"} />
                        </div>
                    </div>
                </InfoCard>

                {/* --- ส่วนคำนวณค่าเสื่อมราคา (เพิ่มตรงนี้) --- */}
                {depreciationData && depreciationData.isDepreciable ? (
                    <InfoCard title="ค่าเสื่อมราคา (Straight Line)" icon={<TrendingDown size={18} />}>
                        <div className="space-y-4">
                            {/* มูลค่าปัจจุบัน (Book Value) */}
                            <div className="p-4 bg-green-50 rounded-lg border border-green-100 flex justify-between items-center">
                                <div>
                                    <span className="text-xs text-green-700 font-semibold uppercase tracking-wider block mb-1">มูลค่าสุทธิทางบัญชี</span>
                                    <span className="text-2xl font-bold text-green-700 block">
                                        ฿{depreciationData.bookValue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </div>

                            {/* Progress Bar อายุการใช้งาน */}
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-slate-500">ใช้งานแล้ว {depreciationData.daysElapsed} วัน</span>
                                    <span className="text-slate-500">{depreciationData.usagePercent?.toFixed(1)}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                                    <div 
                                        className={`h-2.5 rounded-full transition-all duration-500 ${
                                            depreciationData.usagePercent! >= 100 ? 'bg-red-500' : 'bg-blue-500'
                                        }`} 
                                        style={{ width: `${depreciationData.usagePercent}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* รายละเอียดตัวเลข */}
                            <div className="pt-3 border-t border-dashed space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">ค่าเสื่อมสะสม</span>
                                    <span className="text-sm font-semibold text-red-500">
                                        -฿{depreciationData.accumulatedDepreciation?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">ค่าเสื่อม/ปี</span>
                                    <span className="text-sm font-medium text-slate-700">
                                        ฿{depreciationData.yearlyDepreciation?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">ค่าเสื่อม/วัน</span>
                                    <span className="text-sm font-medium text-slate-700">
                                        ฿{depreciationData.dailyDepreciation?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </InfoCard>
                ) : (
                    // กรณีไม่คิดค่าเสื่อม (เช่น ที่ดิน)
                     <InfoCard title="ค่าเสื่อมราคา" icon={<TrendingDown size={18} />}>
                        <div className="p-4 text-center bg-slate-50 rounded text-slate-500 text-sm">
                            รายการนี้ไม่คำนวณค่าเสื่อมราคา <br/> (ที่ดิน / ไม่มีกำหนดอายุ)
                        </div>
                     </InfoCard>
                )}
                {/* ------------------------------------------- */}

                <InfoCard title="วันที่เกี่ยวข้อง" icon={<Calendar size={18} />}>
                   <div className="space-y-4">
                       <InfoItem label="วันที่จัดซื้อ" value={formatDate(assetData.purchaseDate)} />
                       <InfoItem label="วันที่ตรวจรับ" value={formatDate(assetData.receiveDate)} />
                   </div>
                </InfoCard>

            </div>
          </div>
        </div>
      </PageContentLayout>
    </div>
  );
}

// ---------------- UI Components & Helpers ----------------
const InfoCard = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-50 flex items-center gap-2 bg-slate-50/30">
            <span className="text-slate-400">{icon}</span>
            <h3 className="font-semibold text-slate-700">{title}</h3>
        </div>
        <div className="p-6">
            {children}
        </div>
    </div>
);

const InfoItem = ({ label, value, fullWidth = false, highlight = false }: { label: string; value: any; fullWidth?: boolean; highlight?: boolean }) => (
    <div className={`${fullWidth ? "col-span-full" : ""}`}>
        <p className="text-xs text-slate-500 mb-1">{label}</p>
        <p className={`font-medium ${highlight ? "text-blue-600" : "text-slate-900"}`}>{value}</p>
    </div>
);

const StatusBadge = ({ status }: { status: string }) => {
    let colorClass = "bg-gray-100 text-gray-600";
    if (status === "ปกติ") colorClass = "bg-green-100 text-green-700 border-green-200";
    if (status === "ชำรุด") colorClass = "bg-orange-100 text-orange-700 border-orange-200";
    if (status === "เสื่อมสภาพ" || status === "สูญหาย") colorClass = "bg-red-100 text-red-700 border-red-200";

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${colorClass}`}>
            {status}
        </span>
    );
};

const NotFoundState = ({ id, router }: { id: string; router: any }) => (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={32} />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">ไม่พบข้อมูลทรัพย์สิน</h2>
            <p className="text-gray-500 mb-8">รหัส: <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">{id}</span> ไม่มีอยู่ในระบบ</p>
            <ActionButton
                variant="secondary"
                icon={<ArrowLeft size={16} />}
                onClick={() => router.push("/asset/asset")}
            >
                กลับหน้ารายการ
            </ActionButton>
        </div>
    </div>
);

function renderSpecificFields(asset: Asset) {
    if (asset.subCategory === "vehicle") {
        return (
            <InfoCard title="ข้อมูลเฉพาะยานพาหนะ" icon={<Truck size={18} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                    <InfoItem label="ทะเบียนรถ" value={asset.licensePlate || "-"} highlight />
                    <InfoItem label="เลขตัวถัง" value={asset.chassisNo || "-"} />
                    <InfoItem label="เลขเครื่องยนต์" value={asset.engineNo || "-"} />
                    <InfoItem label="ขนาดเครื่องยนต์" value={asset.cc ? `${asset.cc} cc` : "-"} />
                </div>
            </InfoCard>
        );
    }
    if (asset.mainCategory === "land") {
        return (
            <InfoCard title="ข้อมูลเฉพาะที่ดิน" icon={<LandPlot size={18} />}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-8">
                    <InfoItem label="เลขที่โฉนด" value={asset.deedNumber || "-"} highlight />
                    <InfoItem label="เลขที่ดิน" value={asset.landNumber || "-"} />
                    <InfoItem label="หน้าสำรวจ" value={asset.surveyPage || "-"} />
                    <InfoItem label="เนื้อที่" fullWidth value={
                        asset.rai || asset.ngan || asset.wah
                            ? `${asset.rai || 0} ไร่ ${asset.ngan || 0} งาน ${asset.wah || 0} ตร.ว.`
                            : "-"
                    } />
                </div>
            </InfoCard>
        );
    }
    if (asset.mainCategory === "building") {
        return (
            <InfoCard title="ข้อมูลเฉพาะอาคาร" icon={<Building2 size={18} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                    <InfoItem label="ที่อยู่/เลขที่" value={asset.address || "-"} fullWidth />
                    <InfoItem label="พื้นที่ใช้สอย" value={asset.areaSize ? `${asset.areaSize} ตร.ม.` : "-"} />
                    <InfoItem label="ลักษณะโครงสร้าง" value={asset.structureType || "-"} />
                </div>
            </InfoCard>
        );
    }
    return null;
}

function getAssetIcon(mainCategory: string, subCategory?: string) {
    // เช็ค subCategory ก่อน (specific)
    if (subCategory === "vehicle") return <Truck size={40} />;
    
    // แล้วค่อยเช็ค mainCategory (general)
    switch (mainCategory) {
        case "building": return <Building2 size={40} />;
        case "land": return <LandPlot size={40} />;
        default: return <Box size={40} />;
    }
}

function getCategoryLabel(category: string): string {
    const labels: Record<string, string> = {
        durable: "ครุภัณฑ์",
        land: "ที่ดิน",
        building: "อาคารและสิ่งก่อสร้าง",
        intangible: "สินทรัพย์ไม่มีตัวตน",
    };
    return labels[category] || category;
}

function formatDate(date?: string): string {
    if (!date) return "-";
    try {
        return new Date(date).toLocaleDateString("th-TH", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    } catch {
        return date;
    }
}