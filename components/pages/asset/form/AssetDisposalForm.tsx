"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";

interface Props {
  assetId: string;
}

export default function AssetDisposalForm({ assetId }: Props) {
  const router = useRouter();
  // const searchParams = useSearchParams();
  // const assetId = searchParams.get("assetId") || "";

  const { control, handleSubmit, register } = useForm({
    defaultValues: {
      assetId: assetId,
      reason: "",
      disposalDate: null,
      note: "",
    },
  });

  const onSubmit = async (data: any) => {
    console.log("Disposal Data:", data);
    alert("บันทึกการจำหน่ายสำเร็จ (Mock)");
    router.back();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title="จำหน่ายทรัพย์สิน"
        actions={
          <div className="flex items-center gap-2">
            <ActionBtn
              type="button"
              variant="secondary"
              onClick={() => router.back()}
            >
              ยกเลิก
            </ActionBtn>
            <ActionBtn type="submit" variant="primary" form="disposal-form">
              บันทึก
            </ActionBtn>
          </div>
        }
      >
        <div className="max-w-2xl mx-auto">
          <form
            id="disposal-form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 bg-white p-6 rounded-lg shadow"
          >
            <input type="hidden" {...register("assetId")} />

            <div className="grid grid-cols-1 gap-4">
              <Select
                name="reason"
                control={control}
                label="เหตุผลการจำหน่าย"
                options={[
                  { value: "broken", label: "ชำรุด" },
                  { value: "obsolete", label: "เสื่อมสภาพ" },
                  { value: "sold", label: "ขาย" },
                  { value: "donated", label: "บริจาค" },
                  { value: "lost", label: "สูญหาย" },
                ]}
              />
              <DatePicker
                name="disposalDate"
                control={control}
                label="วันที่จำหน่าย"
                required
              />
              <Input 
                name="note" 
                control={control} 
                label="หมายเหตุ" 
              />
            </div>
          </form>
        </div>
      </PageContentLayout>
    </div>
  );
}