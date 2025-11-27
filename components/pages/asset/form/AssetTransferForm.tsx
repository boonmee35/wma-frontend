"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select"; // สำหรับเลือก Asset
import DatePicker from "@/components/form/date-picker";

import DepartmentSelect from "@/components/form/DepartmentSelect";
import { mockAssets } from "@/data/mockAsset";
import AssetSummaryCard from "../AssetSummaryCard";

interface Props {
  assetId: string;
}

export default function AssetTransferForm({ assetId }: Props) {
  const router = useRouter();

  // แปลงข้อมูล Asset เป็น Options สำหรับ Select
  const assetOptions = mockAssets.map((asset) => ({
    value: asset.id,
    label: `${asset.id} : ${asset.name}`,
  }));

  // 1. Setup Form Hook
  const { control, handleSubmit, register, setValue, watch } = useForm({
    defaultValues: {
      assetId: assetId,
      fromDept: "", // ค่านี้จะถูกเติมอัตโนมัติ
      toDept: "",   // ค่านี้จะมาจากการเลือก DepartmentSelect
      transferDate: null,
      note: "",
    },
  });

  // 2. Watch assetId เพื่อดึงข้อมูลมาแสดงและเติมค่า
  const selectedAssetId = watch("assetId");
  const selectedAssetData = mockAssets.find((a) => a.id === selectedAssetId);

  // 3. Logic: เมื่อเลือก Asset เปลี่ยน -> ดึงหน่วยงานเดิมมาใส่ fromDept ทันที
  useEffect(() => {
    if (selectedAssetData) {
      // ดึง Department จากข้อมูล Asset มาใส่ใน fromDept
      setValue("fromDept", selectedAssetData.department as string);
    }
  }, [selectedAssetData, setValue]);

  const onSubmit = async (data: any) => {
    console.log("Transfer Data:", data);
    
    if (data.fromDept === data.toDept) {
      alert("หน่วยงานปลายทางต้องไม่ซ้ำกับหน่วยงานเดิม");
      return;
    }

    alert(`โอนย้ายทรัพย์สินไปยัง ${data.toDept} สำเร็จ (Mock)`);
    router.back();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout
        title="โอนย้ายทรัพย์สิน"
        actions={
          <div className="flex items-center gap-2">
            <ActionBtn
              type="button"
              variant="secondary"
              onClick={() => router.back()}
            >
              ยกเลิก
            </ActionBtn>
            <ActionBtn type="submit" variant="primary" form="transfer-form">
              บันทึก
            </ActionBtn>
          </div>
        }
      >
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* แสดง Card ข้อมูลสินทรัพย์ เพื่อความมั่นใจ */}
          <AssetSummaryCard asset={selectedAssetData} />

          <form
            id="transfer-form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 bg-white p-6 rounded-lg shadow"
          >
            {/* เลือกสินทรัพย์ (เผื่อกรณีต้องการเปลี่ยนรายการ) */}
            <Select
              name="assetId"
              control={control}
              label="เลือกทรัพย์สินที่ต้องการโอนย้าย"
              options={assetOptions}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4 mt-2">
              {/* หน่วยงานเดิม (Auto Populate & Read Only) */}
              <Input
                name="fromDept"
                control={control}
                label="หน่วยงานเดิม (ดึงอัตโนมัติ)"
                required
                disabled // ล็อคไว้ ห้ามแก้ เพราะต้องตรงกับข้อมูลปัจจุบัน
                className="bg-gray-100 text-gray-500"
              />

              {/* หน่วยงานใหม่ (ใช้ DepartmentSelect ตามโจทย์) */}
              <DepartmentSelect
                name="toDept" // ใช้ชื่อ toDept เพื่อสื่อความหมายว่าเป็นปลายทาง
                control={control}
                label="หน่วยงานปลายทาง (ใหม่)"
                required
              />

              <DatePicker
                name="transferDate"
                control={control}
                label="วันที่โอนย้าย"
                required
              />

              <div className="md:col-span-2">
                <Input 
                  name="note" 
                  control={control} 
                  label="หมายเหตุ" 
                />
              </div>
            </div>
          </form>
        </div>
      </PageContentLayout>
    </div>
  );
}