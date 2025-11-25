"use client";

import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import DataTable, { Column } from "@/components/tables/DataTable";
import { Plus, Edit, Eye, QrCode, X, Printer, Download } from "lucide-react";

import { Asset, mockAssets } from "@/data/mockAsset";
import { useRouter } from "next/navigation";

export default function AssetListPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedItems, setSelectedItems] = useState<Asset[]>([]);

    // State สำหรับ QR Code Modal
    const [isQrModalOpen, setIsQrModalOpen] = useState(false);
    const [activeQrAsset, setActiveQrAsset] = useState<Asset | null>(null);

    const router = useRouter();

    // ฟังก์ชันเปิด Modal
    const handleOpenQr = (asset: Asset) => {
        setActiveQrAsset(asset);
        setIsQrModalOpen(true);
    };

    // ฟังก์ชันปิด Modal
    const handleCloseQr = () => {
        setIsQrModalOpen(false);
        setActiveQrAsset(null);
    };

    // ---------------------- Columns ----------------------
    const columns: Column<Asset>[] = [
        {
            header: "รหัสทรัพย์สิน",
            accessorKey: "id",
            width: "150px",
            className: "font-semibold text-[#003B71]",
        },
        {
            header: "ชื่อทรัพย์สิน",
            accessorKey: "name",
        },
        {
            header: "มูลค่า (บาท)",
            accessorKey: "value",
            width: "140px",
            align: "right",
            render: (row) => <span>{row.value.toLocaleString("th-TH")}</span>,
        },
        {
            header: "สถานะ",
            width: "150px",
            align: "center",
            render: (row) => <AssetStatusBadge status={row.status} />,
        },
        {
            header: "หมวดหมู่",
            accessorKey: "category",
            width: "150px",
        },
        {
            header: "หน่วยงาน",
            accessorKey: "department",
            width: "150px",
        },
        {
            header: "ตำแหน่งที่ตั้ง",
            accessorKey: "location",
        },
        {
            header: "จัดการ",
            align: "center",
            width: "110px",
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <button
                        className="p-1.5 text-gray-500 hover:text-[#003B71] bg-gray-100 rounded hover:bg-blue-100 transition-colors"
                        onClick={() => handleOpenQr(row)}
                        title="ดู QR Code"
                    >
                        <QrCode size={16} />
                    </button>
                    <button
                        className="p-1.5 text-gray-500 hover:text-[#003B71] bg-gray-100 rounded hover:bg-blue-100 transition-colors"
                        onClick={() => router.push(`/asset/${row.id}`)}
                        title="ดูรายละเอียด"
                    >
                        <Eye size={16} />
                    </button>

                    <button
                        className="p-1.5 text-gray-500 hover:text-orange-600 bg-gray-100 rounded hover:bg-orange-100 transition-colors"
                        onClick={() => router.push(`/asset/${row.id}/edit`)}
                        title="แก้ไข"
                    >
                        <Edit size={16} />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <PageContentLayout
                title="รายการทรัพย์สิน"
                actions={
                    <ActionButton
                        variant="primary"
                        icon={<Plus size={16} />}
                        onClick={() => router.push("/asset/create")}
                    >
                        เพิ่มทรัพย์สิน
                    </ActionButton>
                }
            >
                <DataTable
                    columns={columns}
                    data={mockAssets}
                    keyExtractor={(item) => item.id}
                    enableSelection
                    onSelectionChange={(items) => setSelectedItems(items)}
                    enableSearch
                    searchPlaceholder="ค้นหารหัสทรัพย์สิน หรือ ชื่อทรัพย์สิน..."
                    pagination={{
                        currentPage,
                        totalPages: 5,
                        totalItems: mockAssets.length,
                        itemsPerPage: 10,
                        onPageChange: (page) => setCurrentPage(page),
                    }}
                />

                {/* ส่วนจัดการรายการที่เลือก (Mockup การปริ้น QR หลายรายการ) */}
                {selectedItems.length > 0 && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-2">
                        <div className="text-sm text-blue-800">
                            <span className="font-semibold">เลือกแล้ว {selectedItems.length} รายการ:</span>{" "}
                            <span className="text-blue-600/80 text-xs ml-2 truncate max-w-[300px] inline-block align-bottom">
                                {selectedItems.map((i) => i.id).join(", ")}
                            </span>
                        </div>
                        <div className="flex gap-2">
                             <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-blue-300 text-blue-700 rounded text-sm hover:bg-blue-100 transition-colors shadow-sm">
                                <Printer size={14} />
                                <span>พิมพ์ QR Code ({selectedItems.length})</span>
                            </button>
                        </div>
                    </div>
                )}
            </PageContentLayout>

            {/* QR Code Modal */}
            {isQrModalOpen && activeQrAsset && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-4 border-b">
                            <h3 className="font-semibold text-lg text-gray-800">QR Code ทรัพย์สิน</h3>
                            <button
                                onClick={handleCloseQr}
                                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 flex flex-col items-center text-center">
                            <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-200 shadow-sm mb-4">
                                {/* ใช้ API ฟรีสร้าง QR Code Mockup */}
                                <img 
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${activeQrAsset.id}`} 
                                    alt="QR Code" 
                                    className="w-40 h-40 object-contain"
                                />
                            </div>
                            
                            <h4 className="text-[#003B71] font-bold text-xl mb-1">{activeQrAsset.id}</h4>
                            <p className="text-gray-600 text-sm mb-4">{activeQrAsset.name}</p>
                            
                            <div className="w-full bg-gray-50 p-3 rounded text-xs text-left space-y-1 text-gray-500 border">
                                <div className="flex justify-between">
                                    <span>หมวดหมู่:</span>
                                    <span className="font-medium text-gray-700">{activeQrAsset.category}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>ตำแหน่ง:</span>
                                    <span className="font-medium text-gray-700">{activeQrAsset.location}</span>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-4 border-t bg-gray-50 flex gap-3">
                            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm shadow-sm">
                                <Download size={16} />
                                บันทึกรูป
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#003B71] text-white rounded-lg hover:bg-[#002a52] transition-colors font-medium text-sm shadow-sm">
                                <Printer size={16} />
                                พิมพ์
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ---------------- Status Badge ----------------

const AssetStatusBadge = ({ status }: { status: string }) => {
    const statusMap: Record<string, string> = {
        ปกติ: "bg-green-50 border-green-300 text-green-700",
        ถูกยืม: "bg-blue-50 border-blue-300 text-blue-700",
        "ซ่อมบำรุง": "bg-yellow-50 border-yellow-300 text-yellow-700",
        "จำหน่าย": "bg-red-50 border-red-300 text-red-700",
        "ชำรุด": "bg-red-50 border-red-300 text-red-700",
        "เสื่อมสภาพ": "bg-red-50 border-red-300 text-red-700",
    };

    return (
        <span
            className={`px-2 py-1 rounded text-xs border font-medium ${statusMap[status] || "bg-gray-50 border-gray-300 text-gray-700"
                }`}
        >
            {status}
        </span>
    );
};