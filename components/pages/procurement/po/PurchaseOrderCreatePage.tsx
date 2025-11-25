"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import {
  Save,
  RotateCcw,
  ShoppingCart, // ไอคอนรถเข็น (สื่อถึงการสั่งซื้อ)
  FileText,
  Truck, // ไอคอนการส่งของ
  Calendar,
  DollarSign,
  User,
  Printer,
  ChevronDown,
  Building2,
  CreditCard,
} from "lucide-react";
import { getPoById } from "@/data/mockPo";
import DatePicker from "@/components/form/date-picker";
import TextArea from "@/components/form/input/TextArea";
import { mockConsiderationResults } from "@/data/mockConsiderationResults";

interface PageProps {
  editId?: string;
}

export default function PurchaseOrderCreatePage({ editId }: PageProps) {
  const router = useRouter();
  const { control, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      considerationId: "",
      projectName: "",

      // PO Info
      poNo: "PO-68-XXXX", // Auto Gen
      poDate: new Date().toISOString().split("T")[0],

      // Supplier Info (Auto-fill)
      supplierName: "",
      supplierAddress: "",
      supplierTaxId: "",

      // Delivery & Payment
      deliveryDate: "",
      deliveryPlace: "องค์การจัดการน้ำเสีย (สำนักงานใหญ่) คลังพัสดุ",
      paymentTerm: "credit_30",

      // Items (Auto-fill)
      items: [] as any[],

      // Signatory
      authorizedSigner: "นายอนุกูล แหลมปัญญา", // Mock
      signerPosition: "ผู้อำนวยการกองพัสดุและบริการ",
    },
  });

  const { fields: itemFields, replace: replaceItems } = useFieldArray({
    control,
    name: "items",
  });

  const watchItems = watch("items");
  const totalAmount = (watchItems || []).reduce(
    (sum, item) => sum + Number(item.qty) * Number(item.pricePerUnit),
    0
  );
  const vatAmount = totalAmount * 0.07;
  const grandTotal = totalAmount + vatAmount;

  const watchedConsiderationId = watch("considerationId");

  useEffect(() => {
    if (watchedConsiderationId) {
      // This logic is for create mode
      if (!editId) {
        const result = mockConsiderationResults.find(
          (r) => r.id === watchedConsiderationId
        );
        if (result) {
          // Fill Supplier Info
          setValue("supplierName", result.winnerName);
          setValue("projectName", result.projectName);
          setValue("supplierAddress", result.supplierAddress);
          setValue("supplierTaxId", result.supplierTaxId);
          // Fill Items
          replaceItems(result.items);
        }
      }
    }
  }, [watchedConsiderationId, setValue, replaceItems, editId]);

  useEffect(() => {
    if (editId) {
      const poData = getPoById(editId);
      if (poData) {
        setValue("considerationId", poData.refConsiderationId);
        setValue("poNo", poData.poNo);
        setValue("poDate", poData.poDate);
        setValue("projectName", poData.projectName);
        setValue("supplierName", poData.vendor.name);
        setValue("supplierAddress", poData.vendor.address);
        setValue("supplierTaxId", poData.vendor.taxId);
        setValue("deliveryDate", poData.terms.delivery);
        setValue("deliveryPlace", poData.deliveryPlace);
        setValue("paymentTerm", "credit_30"); // You might need to map this value
        replaceItems(poData.items.map(item => ({ ...item, pricePerUnit: item.price })));
        setValue("authorizedSigner", poData.authorizedSigner);
        setValue("signerPosition", poData.signerPosition);
      }
    }
  }, [editId, setValue, replaceItems]);

  const onSubmit = (data: any) => {
    console.log("PO Data:", data);
    alert(`บันทึกใบสั่งซื้อ/สั่งจ้าง ${editId ? "แก้ไข" : "สร้างใหม่"} เรียบร้อยแล้ว`);
    router.push("/procurement/po");
  };

  return (
    <PageContentLayout
      title="จัดทำใบสั่งซื้อ/สั่งจ้าง (Create PO)"
      actions={
        <>
          <ActionButton href={`/procurement/po/bill/${editId}`} variant="ghost" icon={<Printer size={16} />} disabled={!editId}>
            พิมพ์ PO
          </ActionButton>
          <ActionButton
            variant="secondary"
            icon={<RotateCcw size={16} />}
            onClick={() => reset()}
            disabled={!!editId}
          >
            ล้างข้อมูล
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            icon={<Save size={16} />}
            onClick={handleSubmit(onSubmit)}
          >
            {editId ? "บันทึกการแก้ไข" : "บันทึก"}
          </ActionButton>
        </>
      }
    >
      <div className="space-y-6">
        {/* 1. อ้างอิงผลการพิจารณา & ข้อมูลผู้ขาย */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Reference */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              1. อ้างอิงผลการพิจารณา (Reference)
            </h4>
            <div className="mb-4">
              <Select
                name="considerationId"
                control={control}
                label="เลือกรายการที่อนุมัติผู้ชนะแล้ว (Select Winner)"
                required
                disabled={!!editId}
                placeholder="-- ค้นหาเลขที่โครงการ / ผู้ชนะ --"
                options={mockConsiderationResults.map((c) => ({
                  label: `[${c.id}] ${c.projectName} (ผู้ชนะ: ${c.winnerName})`,
                  value: c.id,
                }))}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                name="poNo"
                control={control}
                label="เลขที่ใบสั่งซื้อ (PO No.)"
                required
                placeholder="PO-68-XXXX"
                disabled={!!editId}
              />
              <DatePicker
                name="poDate"
                control={control}
                label="วันที่สั่งซื้อ (PO Date)"
                required
              />
            </div>
          </div>

          {/* Right: Supplier Info */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              <Building2 size={20} /> ข้อมูลผู้ขาย (Supplier)
            </h4>
            <div className="space-y-4">
              <Input
                name="supplierName"
                control={control}
                label="ชื่อผู้ขาย/ผู้รับจ้าง"
                className="bg-gray-50"
                disabled
              />
              <Input
                name="supplierTaxId"
                control={control}
                label="เลขประจำตัวผู้เสียภาษี"
                className="bg-gray-50"
                disabled
              />
              <TextArea
                name="supplierAddress"
                control={control}
                label="ที่อยู่"
                className="bg-gray-50"
                disabled
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* 2. รายการพัสดุ (Items) */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
            <FileText size={20} /> 2. รายการสั่งซื้อ (Order Items)
          </h4>

          <div className="overflow-x-auto border rounded-lg shadow-sm mb-4">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-4 py-3 w-10 text-center">#</th>
                  <th className="px-4 py-3">รายการ (Description)</th>
                  <th className="px-4 py-3 text-center w-24">จำนวน</th>
                  <th className="px-4 py-3 text-center w-24">หน่วย</th>
                  <th className="px-4 py-3 text-right w-32">ราคา/หน่วย</th>
                  <th className="px-4 py-3 text-right w-32">รวมเงิน</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {itemFields.map((item, index) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-center">{index + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {watchItems[index].name}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {watchItems[index].qty}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {watchItems[index].unit}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {Number(watchItems[index].pricePerUnit).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-bold">
                      {(
                        Number(watchItems[index].qty) *
                        Number(watchItems[index].pricePerUnit)
                      ).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {itemFields.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-400">
                      {editId ? "กำลังโหลดข้อมูล..." : "กรุณาเลือกรายการอ้างอิงด้านบน"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Grand Total */}
          <div className="flex justify-end">
            <div className="w-full md:w-1/3 bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-2">
              <div className="flex justify-between text-sm">
                <span>รวมเป็นเงิน (Subtotal)</span>
                <span>
                  {totalAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>ภาษีมูลค่าเพิ่ม 7% (VAT)</span>
                <span>
                  {vatAmount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between font-bold text-lg text-[#003B71] pt-2 border-t border-gray-300">
                <span>ยอดรวมทั้งสิ้น (Grand Total)</span>
                <span>
                  {grandTotal.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. การส่งมอบและชำระเงิน */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
            <Truck size={20} /> 3. การส่งมอบและชำระเงิน (Delivery & Payment)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <DatePicker
                name="deliveryDate"
                control={control}
                label="กำหนดส่งมอบภายใน (Delivery Date)"
                required
              />
              <TextArea
                name="deliveryPlace"
                control={control}
                label="สถานที่ส่งมอบ (Delivery Place)"
                required
                rows={2}
              />
            </div>
            <div className="space-y-4">
              <Select
                name="paymentTerm"
                control={control}
                label="เงื่อนไขการชำระเงิน (Payment Term)"
                required
                options={[
                  {
                    label: "เครดิต 30 วัน (Credit 30 Days)",
                    value: "credit_30",
                  },
                  {
                    label: "เครดิต 60 วัน (Credit 60 Days)",
                    value: "credit_60",
                  },
                  { label: "เงินสด/โอนทันที (Cash)", value: "cash" },
                  {
                    label: "แบ่งจ่ายตามงวดงาน (Installment)",
                    value: "installment",
                  },
                ]}
              />
              <Input
                name="authorizedSigner"
                control={control}
                label="ผู้มีอำนาจลงนาม (Authorized Signatory)"
                required
              />
            </div>
          </div>
        </div>
      </div>
    </PageContentLayout>
  );
}
