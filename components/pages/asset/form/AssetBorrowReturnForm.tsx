"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import DatePicker from "@/components/form/date-picker";

// type BorrowReturnMode = "borrow" | "return";
interface Props {
  assetId: string;
  initialMode: "borrow" | "return";
}

export default function AssetBorrowReturnForm({ assetId, initialMode }: Props) {
  const router = useRouter();
  // const searchParams = useSearchParams();
  // const assetId = searchParams.get("assetId") || "";
  // const initialMode = (searchParams.get("mode") as BorrowReturnMode) || "borrow";
  // const [activeMode, setActiveMode] = useState<BorrowReturnMode>(initialMode);

  const [activeMode, setActiveMode] = useState<"borrow" | "return">(initialMode);

  // Setup Form
  const { control, handleSubmit, register, reset } = useForm({
    defaultValues: {
      assetId: assetId,
      // Borrow fields
      borrower: "",
      borrowDate: null,
      expectedReturnDate: null,
      // Return fields
      returner: "",
      returnDate: null,
      // Common
      note: "",
    },
  });

  // Reset form when switching modes (Optional: ถ้าต้องการเคลียร์ค่าเมื่อเปลี่ยน Tab)
  useEffect(() => {
    reset({
        assetId: assetId,
        borrower: "",
        borrowDate: null,
        expectedReturnDate: null,
        returner: "",
        returnDate: null,
        note: "",
    });
  }, [activeMode, assetId, reset]);

  const onSubmit = async (data: any) => {
    // แนบ Mode ไปด้วยเพื่อให้รู้ว่าเป็นการทำรายการอะไร
    const payload = { ...data, actionType: activeMode };
    console.log(`${activeMode === "borrow" ? "ยืม" : "คืน"} Data:`, payload);
    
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
          <div className="flex items-center gap-2">
            <ActionBtn
              type="button"
              variant="secondary"
              onClick={() => router.back()}
            >
              ยกเลิก
            </ActionBtn>
            <ActionBtn type="submit" variant="primary" form="borrow-return-form">
              บันทึก
            </ActionBtn>
          </div>
        }
      >
        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* Tabs Selector */}
          <div className="flex gap-2 bg-white rounded-lg shadow-sm p-1">
            <button
              onClick={() => setActiveMode("borrow")}
              type="button"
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
              type="button"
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
          <form
            id="borrow-return-form"
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white p-6 rounded-lg shadow space-y-4"
          >
            <input type="hidden" {...register("assetId")} />

            {/* Fields for Borrow */}
            {activeMode === "borrow" && (
              <>
                <Input
                  name="borrower"
                  control={control}
                  label="ผู้ยืม"
                  required
                />
                <DatePicker
                  name="borrowDate"
                  control={control}
                  label="วันที่ยืม"
                  required
                />
                <DatePicker
                  name="expectedReturnDate"
                  control={control}
                  label="วันที่คาดว่าจะคืน"
                />
              </>
            )}

            {/* Fields for Return */}
            {activeMode === "return" && (
              <>
                <Input
                  name="returner"
                  control={control}
                  label="ผู้คืน"
                  required
                />
                <DatePicker
                  name="returnDate"
                  control={control}
                  label="วันที่คืน"
                  required
                />
              </>
            )}

            {/* Common Fields */}
            <Input name="note" control={control} label="หมายเหตุ" />
          </form>
        </div>
      </PageContentLayout>
    </div>
  );
}