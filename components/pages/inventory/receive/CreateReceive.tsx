"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import InputField from "@/components/form/input/InputField";
import DatePicker from "@/components/form/date-picker";
import { mockMaterials, mockWarehouses } from "@/data/mockInventory";
import { Plus, Trash2, ArrowLeft, Save } from "lucide-react";

// --- Types & Schema ---
interface ReceiveItem {
    materialId: string;
    qty: number;
    unitCost: number;
    lotNo: string;
    expiryDate?: string;
}

interface CreateReceiveForm {
    docRefNo: string;
    date: string;
    type: "RECEIPT_PURCHASE" | "RECEIPT_DONATION" | "RECEIPT_RETURN" | "RECEIPT_TRANSFER"; // <--- เพิ่มตรงนี้
    warehouseId: string;
    supplierName?: string;
    items: ReceiveItem[];
}

// --- Options ---
const warehouseOptions = mockWarehouses
    .filter((w) => w.isActive)
    .map((w) => ({ value: w.id, label: w.name }));

const materialOptions = mockMaterials
    .filter((m) => m.isActive)
    .map((m) => ({ value: m.id, label: `${m.name} (${m.fullCode})` }));

// <--- เพิ่มตัวเลือกประเภทการรับ ---
const receiveTypeOptions = [
    { value: "RECEIPT_PURCHASE", label: "จัดซื้อ (Purchase)" },
    { value: "RECEIPT_DONATION", label: "รับบริจาค (Donation)" },
    { value: "RECEIPT_RETURN", label: "รับคืนจากหน่วยงาน (Return)" },
    { value: "RECEIPT_TRANSFER", label: "รับโอนระหว่างคลัง (Transfer)" },
];

export default function CreateReceive() {
    const router = useRouter();
    const { control, handleSubmit, formState: { errors } } = useForm<CreateReceiveForm>({
        // resolver: yupResolver(schema),
        defaultValues: {
            date: new Date().toISOString().split('T')[0],
            type: "RECEIPT_PURCHASE", // <--- ค่าเริ่มต้น
            items: [{ materialId: "", qty: 1, unitCost: 0, lotNo: "" }]
        }
    });

    const { fields, append, remove } = useFieldArray({ control, name: "items" });

    const onSubmit = (data: CreateReceiveForm) => {
        console.log("Receive Data:", data);
        alert(`บันทึกการรับ (${data.type}) เรียบร้อย!`);
        router.push("/inventory/receive");
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <form onSubmit={handleSubmit(onSubmit)}>
                <PageContentLayout
                    title="บันทึกรับวัสดุ (Receive)"
                    //   subtitle="นำเข้าพัสดุจากการจัดซื้อ รับบริจาค หรือรับโอน"
                    actions={
                        <div className="flex gap-2">
                            <ActionButton type="button" variant="secondary" onClick={() => router.back()} icon={<ArrowLeft size={16} />}>ยกเลิก</ActionButton>
                            <ActionButton type="submit" variant="primary" icon={<Save size={16} />}>บันทึกรับเข้า</ActionButton>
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
                                required
                                placeholder="PO-67-xxx"
                            />

                            <DatePicker
                                name="date"
                                label="วันที่รับของ"
                                control={control}
                                required
                            />

                            {/* <--- เพิ่ม Select ประเภทตรงนี้ --- */}
                            <Select
                                name="type"
                                label="ประเภทการรับ"
                                control={control}
                                options={receiveTypeOptions}
                                error={!!errors.type}
                                errorMessage={errors.type?.message}
                            />

                            <Select
                                name="warehouseId"
                                label="รับเข้าคลัง"
                                control={control}
                                options={warehouseOptions}
                                error={!!errors.warehouseId}
                                errorMessage={errors.warehouseId?.message}
                            />

                            <div className="md:col-span-2 lg:col-span-4">
                                <InputField
                                    name="supplierName"
                                    label="ผู้จัดจำหน่าย / แหล่งที่มา"
                                    control={control}
                                    placeholder="เช่น บริษัท ก.ไก่ จำกัด, ผู้บริจาค คุณ..."
                                />
                            </div>
                        </div>

                        {/* Items List */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-800">รายการพัสดุ</h3>
                                <ActionButton type="button" variant="ghost" size="sm" icon={<Plus size={16} />} onClick={() => append({ materialId: "", qty: 1, unitCost: 0, lotNo: "" })} className="bg-blue-50 text-blue-600">เพิ่มรายการ</ActionButton>
                            </div>

                            <div className="space-y-4">
                                {fields.map((field, index) => (
                                    <div key={field.id} className="p-4 border rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-12 gap-4 items-end relative">

                                        {/* 1. Select Material (คงเดิม col-span-4) */}
                                        <div className="md:col-span-4">
                                            <Select
                                                name={`items.${index}.materialId`}
                                                label="เลือกวัสดุ"
                                                control={control}
                                                options={materialOptions}
                                                error={!!errors.items?.[index]?.materialId}
                                                placeholder="-- ค้นหาวัสดุ --"
                                            />
                                        </div>

                                        {/* 2. Lot No (คงเดิม col-span-2) */}
                                        <div className="md:col-span-2">
                                            <InputField name={`items.${index}.lotNo`} label="Lot No." control={control} placeholder="ระบุ/Gen Auto" />
                                        </div>

                                        {/* 3. Expiry Date (คงเดิม col-span-2) */}
                                        <div className="md:col-span-2">
                                            <DatePicker name={`items.${index}.expiryDate`} label="วันหมดอายุ" control={control} />
                                        </div>

                                        {/* 4. Qty & Cost (ปรับแก้: เพิ่มเป็น col-span-3 และจัดภายในเป็น grid-cols-2) */}
                                        <div className="md:col-span-3 grid grid-cols-2 gap-2">
                                            <InputField name={`items.${index}.qty`} label="จำนวน" type="number" control={control} />
                                            <InputField name={`items.${index}.unitCost`} label="ต้นทุน/หน่วย" type="number" control={control} />
                                        </div>

                                        {/* 5. Delete Button (ปรับแก้: ลดเหลือ col-span-1) */}
                                        <div className="md:col-span-1 flex justify-end pb-2">
                                            {fields.length > 1 && (
                                                <button type="button" onClick={() => remove(index)} className="text-red-500 hover:bg-red-100 p-2 rounded-full">
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>

                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </PageContentLayout>
            </form>
        </div>
    );
}