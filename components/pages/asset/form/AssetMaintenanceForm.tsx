"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import Button from "@/components/ui/button/Button";
import { ArrowLeft } from "lucide-react";
import AssetActionForm from "./AssetActionForm";

export default function AssetMaintenanceForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const assetId = searchParams.get("assetId") || "";

  const handleSubmit = async (data: any) => {
    console.log("Maintenance Data:", data);
    alert("บันทึกการซ่อมบำรุงสำเร็จ (Mock)");
    router.back();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title="ซ่อมบำรุงทรัพย์สิน"
        actions={
          <Button
            variant="outline"
            onClick={() => router.back()}
            startIcon={<ArrowLeft size={16} />}
          >
            ย้อนกลับ
          </Button>
        }
      >
        <div className="max-w-2xl mx-auto">
          <AssetActionForm
            type="repair"
            assetId={assetId}
            onSubmit={handleSubmit}
          />
        </div>
      </PageContentLayout>
    </div>
  );
}
