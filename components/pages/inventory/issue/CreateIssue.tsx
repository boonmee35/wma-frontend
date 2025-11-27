"use client";

import React, { useEffect, useState } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import * as yup from "yup";
import { useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import InputField from "@/components/form/input/InputField";
import DatePicker from "@/components/form/date-picker";
import { mockMaterials, mockWarehouses, mockInventoryLots } from "@/data/mockInventory";
import { Plus, Trash2, ArrowLeft, Save, AlertCircle } from "lucide-react";
import DepartmentSelect from "@/components/form/DepartmentSelect";

// --- Types ---
interface IssueItem {
  materialId: string;
  qty: number;
}
interface CreateIssueForm {
  docRefNo: string;
  date: string;
  type: "ISSUE_REQ" | "ISSUE_TRANSFER" | "ISSUE_EXPIRE";
  warehouseId: string; // ตัดจากคลังไหน
  departmentCode: string; // หน่วยงานที่ขอเบิก
  items: IssueItem[];
  remark?: string;
}

// --- Schema ---
const schema = yup.object().shape({
  docRefNo: yup.string().required("ระบุเลขที่เอกสาร"),
  date: yup.string().required("ระบุวันที่"),
  type: yup.string().required(),
  warehouseId: yup.string().required("เลือกคลังต้นทาง"),
  departmentCode: yup.string().required("ระบุแผนก/หน่วยงาน"),
  items: yup.array().of(
    yup.object().shape({
      materialId: yup.string().required("เลือกวัสดุ"),
      qty: yup.number().min(1, "ขั้นต่ำ 1").required(),
    })
  ).min(1),
});

// --- Options ---
const warehouseOptions = mockWarehouses.filter(w => w.isActive).map(w => ({ value: w.id, label: w.name }));
const materialOptions = mockMaterials.filter(m => m.isActive).map(m => ({ value: m.id, label: m.name }));
const typeOptions = [
  { value: "ISSUE_REQ", label: "เบิกใช้งานปกติ (Requisition)" },
  { value: "ISSUE_TRANSFER", label: "โอนย้ายระหว่างคลัง (Transfer)" },
  { value: "ISSUE_EXPIRE", label: "ตัดจำหน่ายสินค้าหมดอายุ/ชำรุด" },
];

// --- Component: Stock Checker Row ---
// Component ย่อยเพื่อจัดการ Logic การเช็คสต็อกของแต่ละแถวแยกกัน
const IssueItemRow = ({ index, control, remove, errors, warehouseId }: any) => {
    // Watch ค่า Material เพื่อดึงยอดคงเหลือ
    const selectedMaterialId = useWatch({ control, name: `items.${index}.materialId` });
    
    // จำลองการดึงยอดคงเหลือ (ในระบบจริงจะเป็น API Call)
    const availableStock = React.useMemo(() => {
        if (!selectedMaterialId || !warehouseId) return 0;
        // รวมยอดทุก Lot ของ Material นี้ ใน Warehouse นี้
        return mockInventoryLots
            .filter(l => l.materialId === selectedMaterialId && l.warehouseId === warehouseId)
            .reduce((sum, lot) => sum + lot.currentQty, 0);
    }, [selectedMaterialId, warehouseId]);

    const unit = mockMaterials.find(m => m.id === selectedMaterialId)?.baseUnit || "หน่วย";

    return (
        <div className="p-4 border rounded-lg bg-gray-50 relative">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-6">
                    <Select
                        name={`items.${index}.materialId`}
                        label="เลือกวัสดุ"
                        control={control}
                        options={materialOptions}
                        placeholder="-- เลือกวัสดุที่จะเบิก --"
                        error={!!errors.items?.[index]?.materialId}
                    />
                     {/* แสดงยอดคงเหลือ */}
                    {selectedMaterialId && warehouseId && (
                        <div className="mt-1 text-xs flex items-center gap-1">
                             <span className="text-gray-500">คงเหลือในคลัง:</span>
                             <span className={`font-bold ${availableStock === 0 ? 'text-red-600' : 'text-green-600'}`}>
                                {availableStock.toLocaleString()} {unit}
                             </span>
                        </div>
                    )}
                </div>
                
                <div className="md:col-span-4">
                    <InputField
                        name={`items.${index}.qty`}
                        label="จำนวนที่เบิก *"
                        type="number"
                        control={control}
                        error={!!errors.items?.[index]?.qty}
                        errorMessage={errors.items?.[index]?.qty?.message}
                    />
                </div>

                <div className="md:col-span-2 flex justify-end pt-6">
                    <button type="button" onClick={() => remove(index)} className="text-red-500 hover:bg-red-100 p-2 rounded-full">
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function CreateIssue() {
  const router = useRouter();
  const { control, handleSubmit, formState: { errors } } = useForm<CreateIssueForm>({
    // resolver: yupResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      type: "ISSUE_REQ",
      items: [{ materialId: "", qty: 1 }]
    }
  });

  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  
  // Watch Warehouse ID เพื่อส่งไปเช็คสต็อกในแต่ละ Row
  const selectedWarehouseId = useWatch({ control, name: "warehouseId" });

  const onSubmit = (data: CreateIssueForm) => {
    // Validation เพิ่มเติม: เช็คว่าเบิกเกินมีหรือไม่ (ในระบบจริงทำที่ Backend ด้วย)
    // ตรงนี้ Mock ว่าผ่านตลอด
    console.log("Issue Data:", data);
    alert("บันทึกการเบิกจ่ายเรียบร้อย! ระบบจะตัดสต็อกตาม FIFO");
    router.push("/inventory/issue");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        <PageContentLayout
          title="บันทึกการจ่าย (Issue)"
        //   subtitle="ตัดสต็อกเพื่อใช้งาน, โอนย้าย หรือตัดจำหน่าย (FIFO)"
          actions={
            <div className="flex gap-2">
              <ActionButton type="button" variant="secondary" onClick={() => router.back()} icon={<ArrowLeft size={16} />}>ยกเลิก</ActionButton>
              <ActionButton type="submit" variant="primary" icon={<Save size={16} />}>ยืนยันการจ่าย</ActionButton>
            </div>
          }
        >
          <div className="space-y-6">
            {/* Header Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               <InputField
                name="docRefNo"
                label="เลขที่เอกสาร"
                control={control}
                placeholder="ใบเบิกเลขที่..."
                error={!!errors.docRefNo}
                errorMessage={errors.docRefNo?.message}
                required
               />
               
               <DatePicker
                name="date"
                label="วันที่"
                control={control}
                error={!!errors.date}
                errorMessage={errors.date?.message}
                required
               />

               <Select name="type" label="ประเภทรายการ" control={control} options={typeOptions} />
               <Select name="warehouseId" label="ตัดจากคลัง" control={control} options={warehouseOptions} error={!!errors.warehouseId} errorMessage={errors.warehouseId?.message} />

               <div className="lg:col-span-2">
                <DepartmentSelect
                    name="departmentCode"
                    label="หน่วยงาน/ผู้ขอเบิก"
                    control={control}
                />
               </div>
               <div className="lg:col-span-2">
                <InputField
                    name="remark"
                    label="หมายเหตุ / วัตถุประสงค์"
                    control={control}
                />
               </div>
            </div>

            {/* Notification Banner */}
            <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-100 rounded-lg text-orange-800 text-sm">
                <AlertCircle size={20} className="shrink-0 mt-0.5" />
                <div>
                    <strong>ระบบ FIFO อัตโนมัติ:</strong> ระบบจะทำการตัดยอดจาก Lot ที่เก่าที่สุดก่อนเสมอโดยอัตโนมัติเมื่อท่านกดบันทึก
                </div>
            </div>

            {/* Items List */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-800">รายการตัดจ่าย</h3>
                  <ActionButton type="button" variant="ghost" size="sm" icon={<Plus size={16} />} onClick={() => append({ materialId: "", qty: 1 })} className="bg-blue-50 text-blue-600">เพิ่มรายการ</ActionButton>
               </div>
               
               <div className="space-y-3">
                  {fields.map((field, index) => (
                      <IssueItemRow 
                        key={field.id} 
                        index={index} 
                        control={control} 
                        remove={remove} 
                        errors={errors}
                        warehouseId={selectedWarehouseId} 
                      />
                  ))}
               </div>
            </div>

          </div>
        </PageContentLayout>
      </form>
    </div>
  );
}