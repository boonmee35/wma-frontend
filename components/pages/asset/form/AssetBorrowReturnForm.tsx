"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import Button from "@/components/ui/button/Button";
import { ArrowLeft } from "lucide-react";
import AssetActionForm from "./AssetActionForm";

type BorrowReturnMode = "borrow" | "return";

export default function AssetBorrowReturnForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const assetId = searchParams.get("assetId") || "";
  const mode = (searchParams.get("mode") as BorrowReturnMode) || "borrow";
  const [activeMode, setActiveMode] = useState<BorrowReturnMode>(mode);

  const handleSubmit = async (data: any) => {
    console.log(`${activeMode === "borrow" ? "ยืม" : "คืน"} Data:`, data);
    alert(
      `${activeMode === "borrow" ? "ยืมทรัพย์สิน" : "คืนทรัพย์สิน"}สำเร็จ (Mock)`
    );
    router.back();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title={activeMode === "borrow" ? "ยืมทรัพย์สิน" : "คืนทรัพย์สิน"}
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
        <div className="max-w-2xl space-y-6 mx-auto">
          {/* Mode Tabs */}
          <div className="flex gap-2 bg-white rounded-lg shadow-sm p-1">
            <button
              onClick={() => setActiveMode("borrow")}
              className={`flex-1 px-4 py-2.5 rounded-md font-medium transition-colors ${
                activeMode === "borrow"
                  ? "bg-[#003B71] text-white"
                  : "bg-transparent text-gray-700 hover:bg-gray-50"
              }`}
            >
              ยืมทรัพย์สิน
            </button>
            <button
              onClick={() => setActiveMode("return")}
              className={`flex-1 px-4 py-2.5 rounded-md font-medium transition-colors ${
                activeMode === "return"
                  ? "bg-[#003B71] text-white"
                  : "bg-transparent text-gray-700 hover:bg-gray-50"
              }`}
            >
              คืนทรัพย์สิน
            </button>
          </div>

          {/* Form */}
          <AssetActionForm
            type={activeMode}
            assetId={assetId}
            onSubmit={handleSubmit}
          />
        </div>
      </PageContentLayout>
    </div>
  );
}
