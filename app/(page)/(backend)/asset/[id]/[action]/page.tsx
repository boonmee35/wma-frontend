"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import Button from "@/components/ui/button/Button";
import { ArrowLeft } from "lucide-react";
import AssetActionForm from "@/components/pages/asset/form/AssetActionForm";

// ข้อมูล Action ทั้งหมด
const ACTION_CONFIG = {
  transfer: {
    title: "โอนย้ายทรัพย์สิน",
    successMessage: "โอนย้ายทรัพย์สินสำเร็จ",
  },
  borrow: {
    title: "ยืมทรัพย์สิน",
    successMessage: "ยืมทรัพย์สินสำเร็จ",
  },
  return: {
    title: "คืนทรัพย์สิน",
    successMessage: "คืนทรัพย์สินสำเร็จ",
  },
  repair: {
    title: "ซ่อมบำรุงทรัพย์สิน",
    successMessage: "บันทึกการซ่อมบำรุงสำเร็จ",
  },
  dispose: {
    title: "จำหน่ายทรัพย์สิน",
    successMessage: "บันทึกการจำหน่ายสำเร็จ",
  },
} as const;

type ActionType = keyof typeof ACTION_CONFIG;

export default function AssetActionPage() {
  const router = useRouter();
  const params = useParams();
  const assetId = params.id as string;
  const action = params.action as string;

  // สำหรับ Borrow/Return ที่มีการสลับโหมด
  const [activeMode, setActiveMode] = useState<"borrow" | "return">(
    action === "return" ? "return" : "borrow"
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  // อัพเดท activeMode เมื่อ action เปลี่ยน
  useEffect(() => {
    if (action === "borrow" || action === "return") {
      setActiveMode(action as "borrow" | "return");
    }
  }, [action]);

  // ตรวจสอบว่า action ถูกต้องหรือไม่
  const isValidAction = action in ACTION_CONFIG;
  const isBorrowReturnMode = action === "borrow" || action === "return";

  // Handle Submit
  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const currentAction = isBorrowReturnMode ? activeMode : action;
      console.log(`${currentAction} Data:`, data);

      // TODO: เรียก API ตรงนี้
      // await fetch(`/api/asset/${assetId}/${currentAction}`, {
      //   method: 'POST',
      //   body: JSON.stringify(data)
      // });

      // จำลอง API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const config = ACTION_CONFIG[currentAction as ActionType];
      alert(`${config.successMessage} (Mock)`);
      
      // กลับไปหน้ารายละเอียดทรัพย์สิน
      router.push(`/asset/${assetId}`);
    } catch (error) {
      console.error("Submit error:", error);
      alert("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Cancel
  const handleCancel = () => {
    router.push(`/asset/${assetId}`);
  };

  // กรณี Action ไม่ถูกต้อง
  if (!isValidAction) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <PageContentLayout title="ไม่พบหน้าที่ต้องการ">
          <div className="max-w-2xl mx-auto text-center py-12">
            <div className="text-red-500 text-lg mb-4">
              ไม่พบเมนูที่คุณต้องการ ({action})
            </div>
            <Button variant="primary" onClick={handleCancel}>
              กลับไปหน้ารายละเอียด
            </Button>
          </div>
        </PageContentLayout>
      </div>
    );
  }

  // กำหนด Title ตาม Mode
  const currentAction = isBorrowReturnMode ? activeMode : (action as ActionType);
  const pageTitle = ACTION_CONFIG[currentAction].title;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title={pageTitle}
        actions={
          <Button
            variant="outline"
            onClick={handleCancel}
            startIcon={<ArrowLeft size={16} />}
            disabled={isSubmitting}
          >
            ย้อนกลับ
          </Button>
        }
      >
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Mode Tabs สำหรับ Borrow/Return เท่านั้น */}
          {isBorrowReturnMode && (
            <div className="flex gap-2 bg-white rounded-lg shadow-sm p-1">
              <button
                onClick={() => setActiveMode("borrow")}
                disabled={isSubmitting}
                className={`flex-1 px-4 py-2.5 rounded-md font-medium transition-colors disabled:opacity-50 ${
                  activeMode === "borrow"
                    ? "bg-[#003B71] text-white"
                    : "bg-transparent text-gray-700 hover:bg-gray-50"
                }`}
              >
                ยืมทรัพย์สิน
              </button>
              <button
                onClick={() => setActiveMode("return")}
                disabled={isSubmitting}
                className={`flex-1 px-4 py-2.5 rounded-md font-medium transition-colors disabled:opacity-50 ${
                  activeMode === "return"
                    ? "bg-[#003B71] text-white"
                    : "bg-transparent text-gray-700 hover:bg-gray-50"
                }`}
              >
                คืนทรัพย์สิน
              </button>
            </div>
          )}

          {/* Form */}
          <AssetActionForm
            type={currentAction}
            assetId={assetId}
            onSubmit={handleSubmit}
          />
        </div>
      </PageContentLayout>
    </div>
  );
}