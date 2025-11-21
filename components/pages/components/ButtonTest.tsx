"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import ActionButton from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import MultiSelect from "@/components/form/MultiSelect";
import DatePicker from "@/components/form/date-picker";
import TextArea from "@/components/form/input/TextArea";
import FileInput from "@/components/form/input/FileInput";
import DropzoneInput from "@/components/form/input/DropZone";
import Checkbox from "@/components/form/input/Checkbox";
import RadioGroup from "@/components/form/input/Radio";
import PhoneInput, {
  CountryCode,
} from "@/components/form/group-input/PhoneInput";
import Autocomplete from "@/components/form/input/Autocomplete";
import Switch from "@/components/form/input/Switch";

export default function ButtonTest() {
  const [isAgreed, setIsAgreed] = useState(false);
  const handleClick = () => alert("Clicked!");

  // 3. สร้าง control จาก useForm เพื่อใช้กับ Input
  const { control } = useForm({
    defaultValues: {
      username: "",
      budget: "",
      email: "invalid-email@test", // สมมติค่าเริ่มต้นสำหรับตัวอย่าง Error
      refCode: "REF-2024-001", // <-- ย้ายค่าเริ่มต้นมาไว้ที่นี่
      search: "",
      skills: [],
      comment: "อนุมัติการดำเนินการตามเสนอ", // <-- เพิ่มค่าเริ่มต้นสำหรับ comment ที่นี่
      hobbies: [],
      shipping: "standard", // ค่าปกติ
      status: "approved", // ค่าสำหรับตัวอย่าง Disabled
      province: "", // สำหรับ Autocomplete
      notifications: true, // สำหรับ Switch
    },
  });

  // สมมติข้อมูลไฟล์เดิมจาก API
  const oldFiles = [
    { path: "doc1.pdf", name: "เอกสารแนบ_1.pdf" },
    { path: "img1.jpg", name: "รูปถ่ายสินค้า.jpg" },
  ];

  const countries: CountryCode[] = [
    { code: "TH", label: "+66", flag: "🇹🇭" },
    { code: "US", label: "+1", flag: "🇺🇸" },
    { code: "GB", label: "+44", flag: "🇬🇧" },
  ];

  const provinces = [
    { value: "BKK", label: "กรุงเทพมหานคร" },
    { value: "CNX", label: "เชียงใหม่" },
    { value: "HKT", label: "ภูเก็ต" },
    { value: "KKC", label: "ขอนแก่น" },
    { value: "SKL", label: "สงขลา" },
  ];

  return (
    <div className="p-10 space-y-8 bg-gray-50 min-h-screen max-w-5xl mx-auto font-sans">
      {/* --- ส่วน Buttons เดิม --- */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">
          Button Components
        </h2>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-600">
            1. Variants (รูปแบบสี)
          </h3>
          <div className="flex flex-wrap gap-4">
            <ActionButton onClick={handleClick}>บันทึกข้อมูล</ActionButton>
            <ActionButton variant="secondary">ยกเลิก</ActionButton>
            <ActionButton variant="outline">ดูรายละเอียด</ActionButton>
            <ActionButton variant="danger">ลบข้อมูล</ActionButton>
            <ActionButton variant="ghost">ตั้งค่า</ActionButton>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-600">
            2. Sizes (ขนาด)
          </h3>
          <div className="flex items-end gap-4">
            <ActionButton size="sm">เล็ก (Small)</ActionButton>
            <ActionButton size="md">มาตรฐาน (Medium)</ActionButton>
            <ActionButton size="lg">ใหญ่ (Large)</ActionButton>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-600">
            3. States & Icons
          </h3>
          <div className="flex gap-4">
            <ActionButton isLoading>กำลังบันทึก...</ActionButton>
            <ActionButton disabled>กดไม่ได้</ActionButton>
            <ActionButton
              icon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              }
            >
              เพิ่มรายการใหม่
            </ActionButton>
          </div>
        </div>
      </section>

      <hr className="border-gray-200" />

      {/* --- 4. ส่วน Input ที่เพิ่มเข้ามาใหม่ --- */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">
          Input Components (Form)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* แบบที่ 1: ข้อความปกติ */}
          <Input
            name="username"
            control={control}
            label="ชื่อผู้ใช้งาน"
            placeholder="ระบุชื่อผู้ใช้งาน..."
          />

          {/* แบบที่ 2: ตัวเลข (มีลูกน้ำ ,) */}
          <Input
            name="budget"
            control={control}
            type="number"
            label="งบประมาณโครงการ (บาท)"
            placeholder="0.00"
            decimalPlaces={2}
            hint="ระบบจะใส่ลูกน้ำ (,) ให้อัตโนมัติเมื่อกรอกเสร็จ"
          />

          {/* แบบที่ 3: มี Error State */}
          <Input
            name="email"
            control={control}
            label="อีเมลติดต่อ"
            error={true}
            errorMessage="รูปแบบอีเมลไม่ถูกต้อง"
            rightIcon={
              // ตัวอย่าง Icon (ถ้าไม่มี lib ก็ใช้ svg แบบนี้ได้)
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-red-500"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            }
          />

          {/* แบบที่ 4: มี Icon ค้นหา */}
          <Input
            name="search"
            control={control}
            label="ค้นหาข้อมูล"
            placeholder="พิมพ์คำค้นหา..."
            rightIcon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            }
          />

          {/* แบบที่ 5: Disabled */}
          <Input
            name="refCode"
            control={control}
            label="รหัสอ้างอิง (แก้ไขไม่ได้)"
            disabled
          />

          {/* แบบปกติ (ไม่บังคับ) */}
          <Input name="remark" control={control} label="หมายเหตุ" />

          {/* แบบบังคับ (มีดอกจันแดง *) */}
          <Input
            name="username"
            control={control}
            label="ชื่อผู้ใช้งาน"
            required // <--- ใส่แค่นี้ครับ
          />

          {/* แบบบังคับ + ตัวเลข */}
          <Input
            name="budget"
            control={control}
            type="number"
            label="งบประมาณ"
            required // <--- มีดอกจันแดง
          />

          {/* 1. แบบปกติ */}
          <Select
            name="department"
            control={control}
            label="แผนก"
            placeholder="เลือกแผนก..."
            options={[
              { value: "IT", label: "เทคโนโลยีสารสนเทศ" },
              { value: "HR", label: "ทรัพยากรบุคคล" },
              { value: "ACC", label: "บัญชีและการเงิน" },
            ]}
          />

          {/* 2. แบบ Required (มีดอกจัน) */}
          <Select
            name="role"
            control={control}
            label="ตำแหน่ง"
            required // <--- ใส่แค่นี้ ดอกจันมาเลย
            options={[
              { value: "manager", label: "ผู้จัดการ" },
              { value: "staff", label: "พนักงานทั่วไป" },
            ]}
          />

          {/* 3. แบบมี Error (จำลองสถานะ) */}
          <Select
            name="status"
            control={control}
            label="สถานะการทำงาน"
            error={true}
            errorMessage="กรุณาเลือกสถานะ"
            options={[
              { value: "active", label: "กำลังใช้งาน" },
              { value: "inactive", label: "ระงับการใช้งาน" },
            ]}
          />

          {/* 4. แบบ Disabled */}
          <Select
            name="year"
            control={control}
            label="ปีงบประมาณ (แก้ไขไม่ได้)"
            disabled
            options={[{ value: "2567", label: "2567" }]}
          />

          {/* MultiSelect แบบปกติ */}
          <MultiSelect
            name="skills"
            control={control}
            label="ทักษะความสามารถ"
            options={[
              { value: "react", label: "React" },
              { value: "vue", label: "Vue" },
              { value: "angular", label: "Angular" },
              { value: "svelte", label: "Svelte" },
            ]}
          />

          {/* MultiSelect แบบ Required */}
          <MultiSelect
            name="hobbies"
            control={control}
            label="งานอดิเรก"
            required
            errorMessage="กรุณาเลือกอย่างน้อย 1 อย่าง"
            options={[
              { value: "reading", label: "อ่านหนังสือ" },
              { value: "gaming", label: "เล่นเกม" },
              { value: "traveling", label: "ท่องเที่ยว" },
            ]}
          />

          {/* 1. แบบปกติ */}
          <DatePicker name="birthDate" control={control} label="วันเกิด" />

          {/* 2. แบบ Required (มีดอกจัน) */}
          <DatePicker
            name="startDate"
            control={control}
            label="วันที่เริ่มงาน"
            required
            errorMessage="กรุณาระบุวันที่เริ่มงาน"
          />

          {/* 3. แบบ Disabled */}
          <DatePicker
            name="lockedDate"
            control={control}
            label="วันที่ล็อค (แก้ไขไม่ได้)"
            defaultDate="2023-12-31"
            disabled
          />

          {/* 1. แบบปกติ */}
          <TextArea
            name="description"
            control={control}
            label="รายละเอียดเพิ่มเติม"
            placeholder="ระบุรายละเอียด..."
          />

          {/* 2. แบบ Required + Error (จำลอง) */}
          <TextArea
            name="reason"
            control={control}
            label="เหตุผลและความจำเป็น"
            required
            rows={4}
            error={true}
            errorMessage="กรุณาระบุเหตุผลในการจัดซื้อ"
          />

          {/* 3. แบบ Disabled */}
          <TextArea
            name="comment"
            control={control}
            label="ความคิดเห็นผู้อนุมัติ (แก้ไขไม่ได้)"
            disabled
          />

          {/* 1. แบบปกติ */}
          <FileInput
            name="documents"
            control={control}
            label="เอกสารประกอบ"
            hint="รองรับไฟล์ .pdf, .jpg, .png (ไม่เกิน 5MB)"
          />

          {/* 2. แบบ Required + มีไฟล์เดิม */}
          <FileInput
            name="evidence"
            control={control}
            label="หลักฐานการโอนเงิน"
            required
            imagePath={oldFiles} // ส่งไฟล์เดิมเข้าไป
            onOldFilesChange={(files) =>
              console.log("Remaining old files:", files)
            }
          />

          {/* 3. แบบ Error */}
          <FileInput
            name="profile"
            control={control}
            label="รูปโปรไฟล์"
            error={true}
            errorMessage="ขนาดไฟล์ใหญ่เกินไป"
            multiple={false} // เลือกได้แค่ 1 ไฟล์
          />

          {/* 1. แบบปกติ */}
          <DropzoneInput
            name="files"
            control={control}
            label="อัปโหลดเอกสาร"
            hint="ลากไฟล์มาวาง หรือคลิกเพื่อเลือก"
          />

          {/* 2. แบบ Required พร้อมไฟล์เดิม */}
          <DropzoneInput
            name="images"
            control={control}
            label="รูปภาพผลงาน"
            required
            accept=".jpg,.png,.webp"
            imagePath={[{ name: "old-work.jpg", path: "old-work.jpg" }]}
          />

          {/* 1. ใช้กับ React Hook Form (แนะนำ) */}
          <Checkbox
            name="rememberMe"
            control={control}
            label="จดจำการเข้าสู่ระบบ"
          />

          {/* 2. ใช้กับ State ปกติ */}
          <Checkbox
            name="isAgreed"
            checked={isAgreed}
            onCheckedChange={(val) => setIsAgreed(val)}
            label="ฉันยอมรับเงื่อนไขการใช้งาน"
          />

          {/* 3. สถานะ Disabled */}
          <div className="flex gap-6">
            <Checkbox
              name="isDisable"
              label="ตัวเลือกที่ถูกปิด (ไม่ได้เลือก)"
              disabled
            />
            <Checkbox
              name="isDisable1"
              label="ตัวเลือกที่ถูกปิด (เลือกแล้ว)"
              checked
              disabled
            />
          </div>

          {/* 1. ปกติ (Normal State) */}
          <RadioGroup
            name="shipping"
            control={control}
            label="รูปแบบการจัดส่ง"
            options={[
              { label: "จัดส่งธรรมดา (ฟรี)", value: "standard" },
              { label: "จัดส่งด่วน (+50 บาท)", value: "express" },
            ]}
          />

          {/* 2. ปิดการใช้งาน (Disabled) - แบบเลือกไว้แล้ว */}
          <RadioGroup
            name="status"
            control={control}
            label="สถานะเอกสาร (ตรวจสอบแล้ว - แก้ไขไม่ได้)"
            disabled // <--- สั่งปิดทั้งกลุ่ม
            options={[
              { label: "รอตรวจสอบ", value: "pending" },
              { label: "อนุมัติเรียบร้อย", value: "approved" }, // ตัวนี้จะถูกเลือกและเป็นสีเทาเข้ม
              { label: "ไม่อนุมัติ", value: "rejected" },
            ]}
          />

          {/* 3. แนวนอน + Required */}
          <RadioGroup
            name="size"
            control={control}
            label="ขนาดสินค้า"
            row
            required
            errorMessage="กรุณาเลือกขนาด"
            options={[
              { label: "S", value: "s" },
              { label: "M", value: "m" },
              { label: "L", value: "l" },
              { label: "XL (หมด)", value: "xl", disabled: true }, // ปิดเฉพาะตัวเลือกนี้
            ]}
          />

          {/* 1. แบบปกติ */}
          <PhoneInput
            name="mobile"
            control={control}
            label="เบอร์โทรศัพท์มือถือ"
            countries={countries}
            placeholder="08x-xxx-xxxx"
          />

          {/* 2. แบบ Required + Error */}
          <PhoneInput
            name="fax"
            control={control}
            label="เบอร์แฟกซ์"
            required
            error={true}
            errorMessage="รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง"
            countries={countries}
          />

          {/* 3. แบบ Dropdown อยู่ขวา */}
          <PhoneInput
            name="homePhone"
            control={control}
            label="เบอร์บ้าน"
            selectPosition="end"
            countries={countries}
          />
        </div>
      </section>

      <hr className="border-gray-200" />

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">
          Additional Components
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Autocomplete */}
          <Autocomplete
            name="province"
            control={control}
            label="จังหวัด (ค้นหาได้)"
            placeholder="พิมพ์เพื่อค้นหาจังหวัด..."
            options={provinces}
            required
          />

          {/* 2. Switch */}
          <div className="flex flex-col justify-end pb-2">
            <Switch
              name="notifications"
              control={control}
              label="เปิดการแจ้งเตือนทางอีเมล"
            />
            <div className="h-4"></div> {/* Spacer */}
            <Switch
              name="maintenance"
              control={control}
              label="ปิดปรับปรุงระบบ (Disabled)"
              disabled
            />
          </div>
        </div>
      </section>
    </div>
  );
}
