"use client";

import React, { useEffect, useMemo } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
// import * as yup from "yup"; // ถ้าจะใช้ validation ให้ uncomment และใส่ resolver
import { useRouter } from "next/navigation";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import { mockWarehouses, mockMaterials } from "@/data/mockInventory"; // Import mockMaterials เพื่อดึงข้อมูลมาแก้ไข
import { Plus, Trash2, ArrowLeft, Save, Edit } from "lucide-react";
import DropzoneInput from "@/components/form/input/DropZone";

// --- 1. Types & Schema ---

interface UnitConversionForm {
  name: string;
  factor: number;
  dimension?: string;
  barcode?: string;
}

interface CreateMaterialForm {
  id?: string; // เพิ่ม ID (Optional)
  fsnGroup: string;
  fsnClass: string;
  fsnType: string;
  name: string;
  genericName?: string;
  baseUnit: string;
  category: string; // ปรับ type ให้ยืดหยุ่นขึ้นเล็กน้อยสำหรับ Select
  minStock: number;
  maxStock: number;
  defaultWarehouseId?: string;
  packagings?: UnitConversionForm[];
  locationDetail?: string;
  files?: any[]; // เพิ่มสำหรับรูปภาพ
}

// --- 2. Components ---

const categoryOptions = [
  { value: "GENERAL", label: "ทั่วไป (General)" },
  { value: "CHEMICAL", label: "เคมีภัณฑ์ (Chemical)" },
  { value: "LAB", label: "อุปกรณ์แล็บ (Lab)" },
  { value: "PPE", label: "ความปลอดภัย (PPE)" },
  { value: "SPARE_PART", label: "อะไหล่ (Spare Part)" },
];

const warehouseOptions = mockWarehouses
  .filter((w) => w.isActive)
  .map((w) => ({ value: w.id, label: `${w.name} (${w.code})` }));

// --- Mock Data สำหรับ FSN Dropdown ---
const fsnGroupOptions = [
  { value: "10", label: "10 - วัสดุสำนักงาน" },
  { value: "20", label: "20 - วัสดุไฟฟ้าและวิทยุ" },
  { value: "30", label: "30 - วัสดุวิทยาศาสตร์และการแพทย์" },
  { value: "40", label: "40 - วัสดุก่อสร้าง" },
  { value: "50", label: "50 - ยานพาหนะและขนส่ง" },
];

const fsnClassOptions = [
  { value: "01", label: "01 - กระดาษและผลิตภัณฑ์กระดาษ" },
  { value: "02", label: "02 - เครื่องเขียนและอุปกรณ์" },
  { value: "03", label: "03 - แบบพิมพ์" },
  { value: "04", label: "04 - วัสดุคอมพิวเตอร์" },
  { value: "05", label: "05 - สารเคมีพื้นฐาน" },
];

const fsnTypeOptions = [
  { value: "001", label: "001 - ทั่วไป/ไม่ระบุ" },
  { value: "002", label: "002 - ขนาดเล็ก" },
  { value: "003", label: "003 - ขนาดกลาง" },
  { value: "004", label: "004 - ขนาดใหญ่" },
];

const FormInput = ({ label, error, required, register, name, className = "", ...props }: any) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    <label htmlFor={name} className="text-sm font-semibold text-gray-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      id={name}
      {...register(name)}
      {...props}
      className={`w-full rounded-lg border px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 ${
        error ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-blue-500"
      }`}
    />
    {error && <span className="text-xs text-red-500">{error.message}</span>}
  </div>
);

// --- 3. Main Page Component ---

interface InventoryFormProps {
  editId?: string; // รับ ID เข้ามา ถ้ามีค่า = โหมดแก้ไข
}

export default function InventoryForm({ editId }: InventoryFormProps) {
  const router = useRouter();
  
  // ตรวจสอบโหมด
  const isEditMode = useMemo(() => !!editId, [editId]);

  const {
    register,
    control,
    handleSubmit,
    reset, // ใช้ reset เพื่อใส่ค่าเดิม
    formState: { errors },
  } = useForm<CreateMaterialForm>({
    defaultValues: {
      minStock: 0,
      maxStock: 0,
      category: "GENERAL",
      packagings: [],
      fsnGroup: "",
      fsnClass: "",
      fsnType: "",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "packagings",
  });

  // Watch values for Real-time FSN Preview
  const fsnGroup = useWatch({ control, name: "fsnGroup" }) || "XX";
  const fsnClass = useWatch({ control, name: "fsnClass" }) || "XX";
  const fsnType = useWatch({ control, name: "fsnType" }) || "XXX";

  // --- Logic การดึงข้อมูลมาใส่ (Fetch Data) ---
  useEffect(() => {
    if (isEditMode && editId) {
      // จำลองการดึงข้อมูลจาก Mock Data หรือ API
      const foundItem = mockMaterials.find((m) => m.id === editId);

      if (foundItem) {
        console.log("Fetching item for edit:", foundItem);

        // แปลงข้อมูลจาก DB Structure -> Form Structure
        const formData: CreateMaterialForm = {
          id: foundItem.id,
          name: foundItem.name,
          genericName: foundItem.genericName,
          baseUnit: foundItem.baseUnit,
          category: foundItem.category,
          minStock: foundItem.minStock,
          maxStock: foundItem.maxStock,
          defaultWarehouseId: foundItem.defaultWarehouseId,
          locationDetail: foundItem.locationDetail,
          // Map FSN object -> flat fields
          fsnGroup: foundItem.fsn.group,
          fsnClass: foundItem.fsn.class,
          fsnType: foundItem.fsn.type,
          // Map Packagings
          packagings: foundItem.packagings?.map(p => ({
            name: p.name,
            factor: p.factor,
            dimension: p.dimension,
            barcode: p.barcode
          })) || [],
        };

        // Reset Form ด้วยข้อมูลที่ดึงมา
        reset(formData);
      }
    }
  }, [isEditMode, editId, reset]);

  const onSubmit = (data: CreateMaterialForm) => {
    // Generate Full Code
    const fullCode = `${data.fsnGroup}-${data.fsnClass}-${data.fsnType}`;
    const finalPayload = { ...data, fullCode };

    if (isEditMode) {
      // Logic สำหรับการ Update (PUT/PATCH)
      console.log("UPDATING Data:", finalPayload);
      alert(`แก้ไขรายการ ${finalPayload.name} เรียบร้อย!`);
    } else {
      // Logic สำหรับการ Create (POST)
      console.log("CREATING Data:", finalPayload);
      alert(`บันทึกสำเร็จ! รหัสพัสดุ: ${fullCode}`);
    }

    router.back();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        <PageContentLayout
          // เปลี่ยนชื่อ Title ตามโหมด
          title={isEditMode ? "แก้ไขรายการพัสดุ" : "เพิ่มรายการพัสดุใหม่"}
        //   subtitle={isEditMode ? `รหัสอ้างอิง: ${editId}` : "สร้างทะเบียนวัสดุ Master Data"}
          actions={
            <div className="flex gap-2">
              <ActionButton type="button" variant="secondary" onClick={() => router.back()} icon={<ArrowLeft size={16} />}>
                ยกเลิก
              </ActionButton>
              <ActionButton type="submit" variant="primary" icon={isEditMode ? <Edit size={16} /> : <Save size={16} />}>
                {isEditMode ? "บันทึกการแก้ไข" : "บันทึกข้อมูล"}
              </ActionButton>
            </div>
          }
        >
          <div className="space-y-6">
            
            {/* 1. ข้อมูล FSN (รหัสพัสดุ) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <h3 className="text-lg font-bold text-gray-800">รหัส FSN (Fixed Stock Number)</h3>
                   <p className="text-sm text-gray-500">เลือกหมวดหมู่ตามโครงสร้างมาตรฐาน (กลุ่ม-ประเภท-ชนิด)</p>
                </div>
                <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 text-center min-w-[120px]">
                   <span className="text-xs text-blue-600 block">Preview Code</span>
                   <span className="text-xl font-mono font-bold text-blue-800 tracking-wider">
                      {fsnGroup}-{fsnClass}-{fsnType}
                   </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select
                  name="fsnGroup"
                  label="ส่วนกลุ่ม (Group)"
                  control={control}
                  options={fsnGroupOptions}
                  placeholder="-- เลือกกลุ่ม --"
                  disabled={isEditMode}
                />
                
                <Select
                  name="fsnClass"
                  label="ส่วนประเภท (Class)"
                  control={control}
                  options={fsnClassOptions}
                  placeholder="-- เลือกประเภท --"
                  disabled={isEditMode}
                />

                <Select
                  name="fsnType"
                  label="ส่วนชนิด (Type)"
                  control={control}
                  options={fsnTypeOptions}
                  placeholder="-- เลือกชนิด --"
                  disabled={isEditMode}
                />
              </div>
            </div>

            {/* 2. รายละเอียดทั่วไป */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">รายละเอียดทั่วไป</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput name="name" label="ชื่อพัสดุ" register={register} error={errors.name} required className="md:col-span-2" />
                <FormInput name="genericName" label="ชื่อสามัญ (ถ้ามี)" register={register} error={errors.genericName} className="md:col-span-2" />
                
                <Select
                  name="category"
                  label="หมวดหมู่"
                  control={control}
                  options={categoryOptions}
                  error={!!errors.category}
                  errorMessage={errors.category?.message}
                  required
                />
                
                <FormInput name="baseUnit" label="หน่วยนับหลัก (Base Unit)" placeholder="หน่วยเล็กสุดที่ใช้ตัดสต็อก" register={register} error={errors.baseUnit} required />
              </div>
            </div>

            {/* 3. การควบคุมสต็อก */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">การควบคุมสต็อก & สถานที่เก็บ</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <FormInput name="minStock" label="จุดต่ำสุด (Min)" type="number" register={register} error={errors.minStock} required />
                 <FormInput name="maxStock" label="จุดสูงสุด (Max)" type="number" register={register} error={errors.maxStock} required />
                 
                 <Select
                  name="defaultWarehouseId"
                  label="คลังหลัก (ถ้ามี)"
                  control={control}
                  options={warehouseOptions}
                />
                 
                 <div className="md:col-span-3">
                    <FormInput name="locationDetail" label="รายละเอียดที่เก็บ (Zone/Shelf)" placeholder="ระบุตำแหน่งจัดเก็บกว้างๆ" register={register} />
                 </div>
              </div>
            </div>

            {/* 4. หน่วยบรรจุภัณฑ์ (Packaging) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                 <div>
                    <h3 className="text-lg font-bold text-gray-800">หน่วยบรรจุภัณฑ์ (Packaging)</h3>
                    <p className="text-sm text-gray-500">เพิ่มหน่วยนับรองเพื่อความสะดวกในการรับ/เบิก (เช่น กล่อง, ลัง)</p>
                 </div>
                 <ActionButton 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    icon={<Plus size={16}/>} 
                    className="text-blue-600 bg-blue-50 hover:bg-blue-100"
                    onClick={() => append({ name: '', factor: 1 })}
                 >
                    เพิ่มหน่วย
                 </ActionButton>
              </div>

              {fields.length === 0 && (
                 <div className="text-center py-6 bg-slate-50 border border-dashed rounded-lg text-gray-400">
                    ยังไม่มีการกำหนดหน่วยบรรจุภัณฑ์เพิ่มเติม (ใช้อัตราส่วน 1:1 ตาม Base Unit)
                 </div>
              )}

              <div className="space-y-3">
                 {fields.map((field, index) => (
                    <div key={field.id} className="flex gap-3 items-start p-3 bg-gray-50 rounded-lg border border-gray-200">
                       <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-3">
                          <FormInput 
                             name={`packagings.${index}.name`} 
                             label={index === 0 ? "ชื่อหน่วย" : ""} 
                             placeholder="เช่น กล่อง" 
                             register={register} 
                             error={errors.packagings?.[index]?.name} 
                             required
                          />
                          <FormInput 
                             name={`packagings.${index}.factor`} 
                             label={index === 0 ? "จำนวนต่อหน่วยหลัก" : ""} 
                             type="number" 
                             placeholder="เช่น 12" 
                             register={register} 
                             error={errors.packagings?.[index]?.factor} 
                             required
                          />
                          <FormInput 
                             name={`packagings.${index}.dimension`} 
                             label={index === 0 ? "ขนาด (กxยxส)" : ""} 
                             placeholder="ซม." 
                             register={register} 
                          />
                          <FormInput 
                             name={`packagings.${index}.barcode`} 
                             label={index === 0 ? "Barcode" : ""} 
                             placeholder="สแกนบาร์โค้ด" 
                             register={register} 
                          />
                       </div>
                       <button 
                          type="button" 
                          onClick={() => remove(index)}
                          className={`text-red-500 hover:bg-red-100 p-2 rounded-full transition-colors ${index === 0 ? "mt-6" : "mt-0"}`}
                       >
                          <Trash2 size={18} />
                       </button>
                    </div>
                 ))}
              </div>
            </div>

            {/* 5. อัปโหลดรูปภาพ */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4">อัปโหลดรูปภาพ</h3>
                <div className="w-full">
                    <DropzoneInput
                    name="files"
                    control={control}
                    hint="ลากไฟล์มาวาง หรือคลิกเพื่อเลือก"
                    />
                </div>
            </div>

          </div>
        </PageContentLayout>
      </form>
    </div>
  );
}