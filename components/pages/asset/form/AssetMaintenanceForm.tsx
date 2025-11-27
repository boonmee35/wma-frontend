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

export default function AssetMaintenanceForm({ assetId }: Props) {
  const router = useRouter();
  // const searchParams = useSearchParams();
  // const assetId = searchParams.get("assetId") || "";

  const { control, handleSubmit, register } = useForm({
    defaultValues: {
      assetId: assetId,
      issue: "",
      requester: "",
      status: "pending",
      repairDate: null,
      note: "",
    },
  });

  const onSubmit = async (data: any) => {
    console.log("Maintenance Data:", data);
    alert("บันทึกการซ่อมบำรุงสำเร็จ (Mock)");
    router.back();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title="ซ่อมบำรุงทรัพย์สิน"
        actions={
          <div className="flex items-center gap-2">
            <ActionBtn
              type="button"
              variant="secondary"
              onClick={() => router.back()}
            >
              ยกเลิก
            </ActionBtn>
            <ActionBtn type="submit" variant="primary" form="repair-form">
              บันทึก
            </ActionBtn>
          </div>
        }
      >
        <div className="max-w-2xl mx-auto">
          <form
            id="repair-form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 bg-white p-6 rounded-lg shadow"
          >
            <input type="hidden" {...register("assetId")} />

            <div className="grid grid-cols-1 gap-4">
              <Input
                name="issue"
                control={control}
                label="อาการ / ปัญหา"
                required
              />
              <Input 
                name="requester" 
                control={control} 
                label="ผู้แจ้ง" 
              />
              <Select
                name="status"
                control={control}
                label="สถานะ"
                options={[
                  { value: "pending", label: "รอดำเนินการ" },
                  { value: "in_progress", label: "กำลังซ่อม" },
                  { value: "done", label: "ซ่อมเสร็จ" },
                ]}
              />
              <DatePicker
                name="repairDate"
                control={control}
                label="วันที่ซ่อม"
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