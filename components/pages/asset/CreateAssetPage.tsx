"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Asset, mockAssets, MainCategory, AssetStatus } from "@/data/mockAsset";
import PageContentLayout from "@/components/layout/PageContentLayout";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import { useRouter, useParams } from "next/navigation";
import DatePicker from "@/components/form/date-picker";

// --- 1. ฟังก์ชันสร้างรหัสทรัพย์สิน (FSN) ---
export const generateFSN = (categoryType: MainCategory = "durable") => {
  const prefixMap: Record<MainCategory, string> = {
    durable: "AST",
    land: "LND",
    building: "BLD",
    intangible: "SFT",
  };

  const prefix = prefixMap[categoryType] || "AST";
  const currentYearBE = new Date().getFullYear() + 543;

  const assetsThisYear = mockAssets.filter((asset) => 
    asset.id.startsWith(`${prefix}-${currentYearBE}`)
  );

  if (assetsThisYear.length === 0) {
    return `${prefix}-${currentYearBE}-001`;
  }

  const maxRunNumber = Math.max(
    ...assetsThisYear.map((asset) => {
      const parts = asset.id.split("-");
      return parseInt(parts[2], 10) || 0;
    })
  );

  const nextRunNumber = (maxRunNumber + 1).toString().padStart(3, "0");
  return `${prefix}-${currentYearBE}-${nextRunNumber}`;
};

// --- Option Sets ---
const mainCategoryOptions = [
  { value: "durable" as MainCategory, label: "ครุภัณฑ์ (Durable Goods)" },
  { value: "land" as MainCategory, label: "ที่ดิน (Land)" },
  { value: "building" as MainCategory, label: "อาคารและสิ่งก่อสร้าง (Building & Construction)" },
  { value: "intangible" as MainCategory, label: "สินทรัพย์ไม่มีตัวตน (Intangible Asset)" },
];

const subCategoryOptions = {
  durable: [
    { value: "office", label: "ครุภัณฑ์สำนักงาน" },
    { value: "computer", label: "ครุภัณฑ์คอมพิวเตอร์" },
    { value: "vehicle", label: "ครุภัณฑ์ยานพาหนะและขนส่ง" },
    { value: "electrical", label: "ครุภัณฑ์ไฟฟ้าและวิทยุ" },
  ],
  land: [
    { value: "land_empty", label: "ที่ดินว่างเปล่า" },
    { value: "land_with_building", label: "ที่ดินพร้อมสิ่งปลูกสร้าง" },
  ],
  building: [
    { value: "office_building", label: "อาคารสำนักงาน" },
    { value: "warehouse", label: "โรงเก็บพัสดุ/คลังสินค้า" },
    { value: "residence", label: "บ้านพักอาศัย" },
  ],
  intangible: [
    { value: "software", label: "โปรแกรมคอมพิวเตอร์ (Software)" },
    { value: "copyright", label: "ลิขสิทธิ์ (Copyright)" },
    { value: "patent", label: "สิทธิบัตร (Patent)" },
  ],
};

const budgetSourceOptions = [
  { value: "budget", label: "เงินงบประมาณแผ่นดิน" },
  { value: "revenue", label: "เงินรายได้" },
  { value: "donation", label: "เงินบริจาค/รับบริจาค" },
  { value: "loan", label: "เงินกู้" },
];

const acquisitionMethodOptions = [
  { value: "buy", label: "จัดซื้อ/จัดจ้าง" },
  { value: "e-bidding", label: "ประกวดราคาอิเล็กทรอนิกส์ (e-bidding)" },
  { value: "specific", label: "เฉพาะเจาะจง" },
  { value: "donation", label: "รับบริจาค" },
  { value: "transfer", label: "รับโอน" },
];

const statusOptions = [
  { value: "ปกติ" as AssetStatus, label: "ปกติ (ใช้งานได้)" },
  { value: "ชำรุด" as AssetStatus, label: "ชำรุด (รอซ่อม)" },
  { value: "เสื่อมสภาพ" as AssetStatus, label: "เสื่อมสภาพ (รอจำหน่าย)" },
  { value: "สูญหาย" as AssetStatus, label: "สูญหาย" },
];

// --- Form Type Definition ---
interface AssetFormData {
  id: string;
  fiscalYear: number;
  status: AssetStatus;
  mainCategory: MainCategory;
  subCategory: string;
  category: string;
  name: string;
  brand?: string;
  model?: string;
  serial?: string;
  licensePlate?: string;
  chassisNo?: string;
  engineNo?: string;
  cc?: number;
  deedNumber?: string;
  landNumber?: string;
  surveyPage?: string;
  mapSheet?: string;
  rai?: number;
  ngan?: number;
  wah?: number;
  address?: string;
  areaSize?: number;
  structureType?: string;
  floors?: number;
  budgetSource?: string;
  acquisitionMethod?: string;
  receiveDate?: string;
  purchaseDate?: string;
  contractNo?: string;
  contractDate?: string;
  vendorName?: string;
  value: number;
  salvageValue?: number;
  usefulLife?: number;
  depreciationRate?: number;
  warrantyStart?: string;
  warrantyEnd?: string;
  department: string;
  personInCharge?: string;
  location: string;
}

export default function AssetRegisterFormPage() {
  const router = useRouter();
  const params = useParams();
  
  // ตรวจสอบว่าเป็นโหมด Edit หรือ Create
  const assetId = params?.id as string | undefined;
  const isEditMode = !!assetId && assetId !== "new";
  
  const [loading, setLoading] = useState(isEditMode);
  const [pageTitle, setPageTitle] = useState("จัดทำทะเบียนคุมทรัพย์สินถาวร");

  const { control, handleSubmit, watch, reset, setValue } = useForm<AssetFormData>({
    defaultValues: {
      id: generateFSN(),
      fiscalYear: new Date().getFullYear() + 543,
      status: "ปกติ" as AssetStatus,
      mainCategory: "durable" as MainCategory,
      category: "durable", // สำหรับ backward compatibility
      subCategory: "",
      name: "",
      value: 0,
      salvageValue: 1,
      usefulLife: 5,
      department: "",
      location: "",
      receiveDate: new Date().toISOString().split("T")[0],
    },
  });

  const watchMainCategory = watch("mainCategory");
  const watchSubCategory = watch("subCategory");

  // Load ข้อมูลสำหรับ Edit Mode
  useEffect(() => {
    if (isEditMode) {
      const asset = mockAssets.find((a) => a.id === assetId);
      
      if (asset) {
        setPageTitle(`แก้ไขทะเบียนทรัพย์สิน: ${asset.name}`);
        
        // Reset form with existing data
        reset({
          id: asset.id,
          fiscalYear: asset.fiscalYear,
          status: asset.status,
          mainCategory: asset.mainCategory,
          category: asset.category,
          subCategory: asset.subCategory,
          name: asset.name,
          brand: asset.brand,
          model: asset.model,
          serial: asset.serial,
          // Vehicle specific
          licensePlate: asset.licensePlate,
          chassisNo: asset.chassisNo,
          engineNo: asset.engineNo,
          cc: asset.cc,
          // Land specific
          deedNumber: asset.deedNumber,
          landNumber: asset.landNumber,
          surveyPage: asset.surveyPage,
          rai: asset.rai,
          ngan: asset.ngan,
          wah: asset.wah,
          // Building specific
          address: asset.address,
          areaSize: asset.areaSize,
          structureType: asset.structureType,
          // Acquisition
          budgetSource: asset.budgetSource,
          receiveDate: asset.receiveDate,
          purchaseDate: asset.purchaseDate,
          vendorName: asset.vendorName,
          // Financial
          value: asset.value,
          salvageValue: asset.salvageValue,
          usefulLife: asset.usefulLife,
          // Warranty
          warrantyStart: asset.warrantyStart,
          warrantyEnd: asset.warrantyEnd,
          // Location & Owner
          department: asset.department,
          personInCharge: asset.personInCharge,
          location: asset.location,
        });
        
        setLoading(false);
      } else {
        alert("ไม่พบข้อมูลทรัพย์สิน");
        router.push("/assets");
      }
    } else {
      // Create mode - generate new FSN
      setValue("id", generateFSN());
      setPageTitle("จัดทำทะเบียนคุมทรัพย์สินถาวรใหม่");
    }
  }, [assetId, isEditMode, reset, setValue, router]);

  const onSubmit = (data: AssetFormData) => {
    // สร้าง Asset Object ที่สอดคล้องกับ Interface
    const assetData: Partial<Asset> = {
      id: data.id,
      fiscalYear: data.fiscalYear,
      name: data.name,
      mainCategory: data.mainCategory,
      category: data.mainCategory, // backward compatibility
      subCategory: data.subCategory,
      brand: data.brand,
      model: data.model,
      serial: data.serial,
      department: data.department,
      location: data.location,
      personInCharge: data.personInCharge,
      status: data.status,
      value: data.value,
      salvageValue: data.salvageValue,
      usefulLife: data.usefulLife,
      receiveDate: data.receiveDate || new Date().toISOString().split("T")[0],
      purchaseDate: data.purchaseDate,
      budgetSource: data.budgetSource,
      vendorName: data.vendorName,
      warrantyStart: data.warrantyStart,
      warrantyEnd: data.warrantyEnd,
      // Vehicle fields
      licensePlate: data.licensePlate,
      chassisNo: data.chassisNo,
      engineNo: data.engineNo,
      cc: data.cc,
      // Land fields
      deedNumber: data.deedNumber,
      landNumber: data.landNumber,
      surveyPage: data.surveyPage,
      rai: data.rai,
      ngan: data.ngan,
      wah: data.wah,
      // Building fields
      address: data.address,
      areaSize: data.areaSize,
      structureType: data.structureType,
    };

    console.log(isEditMode ? "Update Asset:" : "Create Asset:", assetData);
    
    if (isEditMode) {
      // TODO: เรียก API สำหรับ Update
      alert(`แก้ไขทะเบียนทรัพย์สิน ${data.id} สำเร็จ`);
    } else {
      // TODO: เรียก API สำหรับ Create
      alert(`บันทึกทะเบียนทรัพย์สินใหม่ ${data.id} สำเร็จ`);
    }
    
    router.back();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PageContentLayout title={pageTitle}>
        <div className="max-w-5xl mx-auto pb-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* 1. ข้อมูลทั่วไป */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                ข้อมูลทั่วไปและประเภทสินทรัพย์
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                  name="id" 
                  control={control} 
                  label="รหัสทรัพย์สิน (Asset No.)" 
                  disabled 
                  readOnly 
                />
                <Input 
                  name="fiscalYear" 
                  control={control} 
                  label="ปีงบประมาณ" 
                  type="number" 
                  required 
                />
                
                <Select 
                  name="mainCategory" 
                  control={control} 
                  label="ประเภทหลัก" 
                  options={mainCategoryOptions} 
                  required
                  disabled={isEditMode} // ไม่ให้เปลี่ยนประเภทตอนแก้ไข
                  onChange={(e) => {
                    if (!isEditMode) {
                      setValue("subCategory", "");
                    }
                  }}
                />

                <Select 
                  name="subCategory" 
                  control={control} 
                  label="ประเภทย่อย/ชนิด" 
                  options={subCategoryOptions[watchMainCategory as keyof typeof subCategoryOptions] || []} 
                  required 
                />

                <Input 
                  name="name" 
                  control={control} 
                  label="ชื่อรายการทรัพย์สิน" 
                  placeholder="ระบุชื่อเต็มของทรัพย์สิน" 
                  required 
                  className="md:col-span-2" 
                />
                <Input 
                  name="brand" 
                  control={control} 
                  label="ยี่ห้อ/บริษัทผู้ผลิต" 
                  placeholder="เช่น Dell, Toyota, Sansiri" 
                />
                <Input 
                  name="model" 
                  control={control} 
                  label="รุ่น/แบบ (Model)" 
                />
              </div>
            </div>

            {/* 2. ข้อมูลเฉพาะตามประเภท */}
            {watchMainCategory === "durable" && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                  รายละเอียดจำเพาะ (ครุภัณฑ์)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    name="serial" 
                    control={control} 
                    label="Serial Number (S/N)" 
                    placeholder="ระบุหมายเลขเครื่อง" 
                  />
                  
                  {watchSubCategory === "vehicle" && (
                    <>
                      <Input 
                        name="licensePlate" 
                        control={control} 
                        label="ทะเบียนรถ" 
                        placeholder="กข-xxxx" 
                      />
                      <Input 
                        name="chassisNo" 
                        control={control} 
                        label="เลขตัวถัง" 
                      />
                      <Input 
                        name="engineNo" 
                        control={control} 
                        label="เลขเครื่องยนต์" 
                      />
                      <Input 
                        name="cc" 
                        control={control} 
                        label="ขนาดความจุ (CC)" 
                        type="number" 
                      />
                    </>
                  )}
                </div>
              </div>
            )}

            {watchMainCategory === "land" && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                  รายละเอียดจำเพาะ (ที่ดิน)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input 
                    name="deedNumber" 
                    control={control} 
                    label="เลขที่โฉนด" 
                    required 
                  />
                  <Input 
                    name="landNumber" 
                    control={control} 
                    label="เลขที่ดิน" 
                  />
                  <Input 
                    name="surveyPage" 
                    control={control} 
                    label="หน้าสำรวจ" 
                  />
                  <Input 
                    name="mapSheet" 
                    control={control} 
                    label="ระวาง" 
                  />
                  <Input 
                    name="rai" 
                    control={control} 
                    label="เนื้อที่ (ไร่)" 
                    type="number" 
                  />
                  <div className="flex gap-2">
                    <Input 
                      name="ngan" 
                      control={control} 
                      label="(งาน)" 
                      type="number"
                      step="0.01"
                    />
                    <Input 
                      name="wah" 
                      control={control} 
                      label="(ตร.ว.)" 
                      type="number"
                      step="0.01"
                    />
                  </div>
                </div>
              </div>
            )}

            {watchMainCategory === "building" && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                  รายละเอียดจำเพาะ (อาคาร/สิ่งปลูกสร้าง)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    name="address" 
                    control={control} 
                    label="ตั้งอยู่บนเลขที่" 
                  />
                  <Input 
                    name="areaSize" 
                    control={control} 
                    label="พื้นที่ใช้สอย (ตร.ม.)" 
                    type="number"
                    step="0.01"
                  />
                  <Input 
                    name="structureType" 
                    control={control} 
                    label="ลักษณะโครงสร้าง" 
                    placeholder="เช่น คอนกรีตเสริมเหล็ก" 
                  />
                </div>
              </div>
            )}

            {/* 3. การได้มาและงบประมาณ */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                การได้มาและแหล่งเงิน
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select 
                  name="budgetSource" 
                  control={control} 
                  label="แหล่งเงิน" 
                  options={budgetSourceOptions} 
                />
                <Select 
                  name="acquisitionMethod" 
                  control={control} 
                  label="วิธีการได้มา" 
                  options={acquisitionMethodOptions} 
                />
                <DatePicker 
                  name="receiveDate" 
                  control={control} 
                  label="วันที่ตรวจรับ/ขึ้นทะเบียน" 
                />
                
                <Input 
                  name="contractNo" 
                  control={control} 
                  label="เลขที่สัญญา/ใบสั่งซื้อ" 
                />
                <DatePicker 
                  name="contractDate" 
                  control={control} 
                  label="วันที่ลงนามสัญญา" 
                />
                <Input 
                  name="vendorName" 
                  control={control} 
                  label="ผู้ขาย/ผู้รับจ้าง/ผู้บริจาค" 
                />
              </div>
            </div>

            {/* 4. ข้อมูลทางการเงิน */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                มูลค่าและค่าเสื่อมราคา (Accounting)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input 
                  name="value" 
                  control={control} 
                  label="มูลค่าทุน (บาท)" 
                  type="number" 
                  required 
                />
                <Input 
                  name="salvageValue" 
                  control={control} 
                  label="ราคาซาก (บาท)" 
                  type="number" 
                  placeholder="ปกติ 1 บาท" 
                />
                <Input 
                  name="usefulLife" 
                  control={control} 
                  label="อายุการใช้งาน (ปี)" 
                  type="number" 
                />
                <Input 
                  name="depreciationRate" 
                  control={control} 
                  label="อัตราค่าเสื่อม (%)" 
                  type="number" 
                />
              </div>
              
              {watchMainCategory !== "land" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 border-t pt-4">
                  <DatePicker 
                    name="warrantyStart" 
                    control={control} 
                    label="วันเริ่มรับประกัน" 
                  />
                  <DatePicker 
                    name="warrantyEnd" 
                    control={control} 
                    label="วันสิ้นสุดรับประกัน" 
                  />
                </div>
              )}
            </div>

            {/* 5. สถานะและที่ตั้ง */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                หน่วยงานครอบครองและสถานที่
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                  name="department" 
                  control={control} 
                  label="หน่วยงานที่รับผิดชอบ" 
                  required 
                />
                <Input 
                  name="personInCharge" 
                  control={control} 
                  label="ผู้เบิก/ผู้รับผิดชอบ" 
                />
                <Input 
                  name="location" 
                  control={control} 
                  label="สถานที่ตั้ง/เก็บรักษา" 
                  placeholder="ระบุอาคาร ชั้น ห้อง" 
                  required 
                />
                <Select 
                  name="status" 
                  control={control} 
                  label="สถานะปัจจุบัน" 
                  options={statusOptions} 
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => router.back()}
              >
                ยกเลิก
              </Button>
              <Button 
                type="submit" 
                variant="primary" 
                className="w-40"
              >
                {isEditMode ? "บันทึกการแก้ไข" : "บันทึกทะเบียน"}
              </Button>
            </div>
          </form>
        </div>
      </PageContentLayout>
    </div>
  );
}