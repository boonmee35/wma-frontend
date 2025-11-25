"use client";

import React from "react";
import { useForm } from "react-hook-form";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import Button from "@/components/ui/button/Button";
import DatePicker from "@/components/form/date-picker";

type ActionType = "transfer" | "borrow" | "return" | "repair" | "dispose";

interface Props {
  type: ActionType;
  assetId?: string;
  defaultValues?: Record<string, any>;
  onSubmit: (data: any) => Promise<void> | void;
}

const typeLabelMap: Record<ActionType, string> = {
  transfer: "โอนย้าย",
  borrow: "ยืม",
  return: "คืน",
  repair: "ซ่อมบำรุง",
  dispose: "จำหน่าย",
};

export default function AssetActionForm({ type, assetId, defaultValues = {}, onSubmit }: Props) {
  const { control, handleSubmit, register } = useForm({
    defaultValues: { assetId, ...defaultValues },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-medium">ทำรายการ: {typeLabelMap[type]}</h3>

      <input type="hidden" {...register("assetId")} />

      {/* Common fields */}
      {type === "transfer" && (
        <>
          <Input name="fromDept" control={control} label="หน่วยงานเดิม" required />
          <Input name="toDept" control={control} label="หน่วยงานใหม่" required />
          <DatePicker name="transferDate" control={control} label="วันที่โอนย้าย" required />
          <Input name="note" control={control} label="หมายเหตุ" />
        </>
      )}

      {type === "borrow" && (
        <>
          <Input name="borrower" control={control} label="ผู้ยืม" required />
          <DatePicker name="borrowDate" control={control} label="วันที่ยืม" required />
          <DatePicker name="expectedReturnDate" control={control} label="วันที่คาดว่าจะคืน" />
          <Input name="note" control={control} label="หมายเหตุ" />
        </>
      )}

      {type === "return" && (
        <>
          <Input name="returner" control={control} label="ผู้คืน" required />
          <DatePicker name="returnDate" control={control} label="วันที่คืน" required />
          <Input name="note" control={control} label="หมายเหตุ" />
        </>
      )}

      {type === "repair" && (
        <>
          <Input name="issue" control={control} label="อาการ / ปัญหา" required />
          <Input name="requester" control={control} label="ผู้แจ้ง" />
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
          <DatePicker name="repairDate" control={control} label="วันที่ซ่อม" />
          <Input name="note" control={control} label="หมายเหตุ" />
        </>
      )}

      {type === "dispose" && (
        <>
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
          <DatePicker name="disposalDate" control={control} label="วันที่จำหน่าย" required />
          <Input name="note" control={control} label="หมายเหตุ" />
        </>
      )}

      <div className="flex gap-2 justify-end">
        <Button type="submit" variant="primary">บันทึก</Button>
      </div>
    </form>
  );
}
