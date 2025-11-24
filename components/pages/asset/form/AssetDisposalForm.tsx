"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import Button from "@/components/ui/button/Button";
import { ArrowLeft } from "lucide-react";
import AssetActionForm from "./AssetActionForm";

export default function AssetDisposalForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const assetId = searchParams.get("assetId") || "";

  const handleSubmit = async (data: any) => {
    console.log("Disposal Data:", data);
    alert("บันทึกการจำหน่ายสำเร็จ (Mock)");
    router.back();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title="จำหน่ายทรัพย์สิน"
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
            type="dispose"
            assetId={assetId}
            onSubmit={handleSubmit}
          />
        </div>
      </PageContentLayout>
    </div>
  );
}
