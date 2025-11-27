"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import Button from "@/components/ui/button/Button";

// Import Form เฉพาะทางที่เราสร้างไว้
// (ตรวจสอบ Path ให้ตรงกับที่คุณเก็บไฟล์ไว้นะครับ)
import AssetTransferForm from "./AssetTransferForm";
import AssetMaintenanceForm from "./AssetMaintenanceForm";
import AssetDisposalForm from "./AssetDisposalForm";
import AssetBorrowReturnForm from "./AssetBorrowReturnForm";

export default function AssetActionPage() {
  const router = useRouter();
  const params = useParams();
  
  // ดึงค่าจาก URL Parameters
  // ตัวอย่าง URL: /asset/[id]/[action]
  const assetId = params.id as string;
  const action = params.action as string;

  // -------------------------------------------------------
  // เลือกแสดง Component ตาม Action
  // -------------------------------------------------------
  switch (action) {
    case "transfer":
      return <AssetTransferForm assetId={assetId} />;

    case "repair":
      return <AssetMaintenanceForm assetId={assetId} />;

    case "dispose":
      return <AssetDisposalForm assetId={assetId} />;

    case "borrow":
    case "return":
      // ส่ง initialMode ไปบอก Form ว่าเข้ามาด้วย url ไหน
      return (
        <AssetBorrowReturnForm 
          assetId={assetId} 
          initialMode={action as "borrow" | "return"} 
        />
      );

    default:
      // กรณีระบุ Action ไม่ถูกต้อง (404 Logic)
      return (
        <div className="min-h-screen bg-slate-50 p-8">
          <PageContentLayout title="ไม่พบหน้าที่ต้องการ">
            <div className="max-w-2xl mx-auto text-center py-12">
              <div className="text-red-500 text-lg mb-4">
                ไม่พบเมนูการทำงาน: "{action}"
              </div>
              <Button variant="primary" onClick={() => router.push(`/asset/${assetId}`)}>
                กลับไปหน้ารายละเอียด
              </Button>
            </div>
          </PageContentLayout>
        </div>
      );
  }
}