"use client";
import React, { useEffect } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import {
  Save,
  ArrowLeft,
  RotateCcw,
  Users,
  FileText,
  Plus,
  Trash2,
  Briefcase,
  User,
  ChevronDown,
  Calendar as CalendarIcon,
} from "lucide-react";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";
import Input from "@/components/form/input/InputField";
import { mockAppoints } from "@/data/mockAppoint"; // ใช้สำหรับ dropdown โครงการ
import { getCommitteeById } from "@/data/mockCommittee"; // import function สำหรับดึงข้อมูล
import { useRouter } from "next/navigation";

interface Props {
  id?: string;
}

export default function CommitteeAppointmentPage({ id }: Props) {
  const router = useRouter();
  const { control, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      projectId: "",

      // Read-only project info
      projectCode: "",
      contractNo: "",
      supplierName: "",

      // Appointment Info
      orderNo: "",
      orderDate: "",

      // Committee Array
      committeeMembers: [
        { name: "", position: "", role: "chairman" }, // Default 1 row
      ],
    },
  });

  // ใช้ useFieldArray สำหรับจัดการตารางรายชื่อแบบ Dynamic
  const { fields, append, remove } = useFieldArray({
    control,
    name: "committeeMembers",
  });

  // Watch Project ID เพื่อดึงข้อมูลอัตโนมัติ
  const selectedProjectId = watch("projectId");

  // ตรวจสอบว่าเป็นโหมดแก้ไขหรือไม่
  const isEditMode = !!id;

  // --- Simulate Fetch Data on Edit Mode ---
  useEffect(() => {
    if (isEditMode) {
      const committeeId = parseInt(id, 10);
      const data = getCommitteeById(committeeId);
      if (data) {
        reset(data); // ใช้ reset เพื่อเติมข้อมูลทั้งหมดลงในฟอร์ม
      } else {
        alert("ไม่พบข้อมูลคำสั่งแต่งตั้ง");
        router.back();
      }
    }
  }, [id, isEditMode, reset, router]);

  useEffect(() => {
    if (selectedProjectId) {
      const project = mockAppoints.find(
        (p) => p.id === Number(selectedProjectId)
      );
      if (project) {
        setValue("projectCode", project.projectCode);
        setValue("contractNo", project.contractNo);
        setValue("supplierName", project.supplierName);
      }
    } else {
      setValue("projectCode", "");
      setValue("contractNo", "");
      setValue("supplierName", "");
    }
  }, [selectedProjectId, setValue]);

  const onSubmit = (data: any) => {
    console.log("Committee Appointment Data:", data);
    if (isEditMode) {
      alert("แก้ไขคำสั่งแต่งตั้งคณะกรรมการเรียบร้อยแล้ว");
    } else {
      alert("บันทึกคำสั่งแต่งตั้งคณะกรรมการเรียบร้อยแล้ว");
    }
    router.push("/procurement/appoint");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title={
          isEditMode
            ? "แก้ไขคำสั่งแต่งตั้งคณะกรรมการ"
            : "แต่งตั้งคณะกรรมการ (Committee Appointment)"
        }
        actions={
          <>
            {isEditMode ? (
              <ActionBtn
                type="button"
                variant="secondary"
                icon={<ArrowLeft size={16} />}
                onClick={() => router.back()}
              >
                ย้อนกลับ
              </ActionBtn>
            ) : (
              <ActionBtn
                type="button"
                variant="secondary"
                icon={<RotateCcw size={16} />}
                onClick={() => reset()}
              >
                ล้างข้อมูล
              </ActionBtn>
            )}
            <ActionBtn
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
            >
              {isEditMode ? "บันทึกการแก้ไข" : "บันทึกคำสั่ง"}
            </ActionBtn>
          </>
        }
      >
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Section 1: อ้างอิงโครงการ (Project Reference) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <Briefcase size={20} /> 1. อ้างอิงโครงการ (Project Reference)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Select
                  name="projectId"
                  control={control}
                  label="เลือกโครงการ (Select Project)"
                  required
                  disabled={isEditMode} // ไม่ให้แก้ไขโครงการในโหมด Edit
                  placeholder="-- เลือกโครงการที่ต้องการแต่งตั้งกรรมการ --"
                  options={mockAppoints.map((p) => ({
                    label: `${p.projectCode} : ${p.projectName}`,
                    value: p.id.toString(), // แปลง value ให้เป็น String
                  }))}
                />
              </div>
              <Input
                name="contractNo"
                control={control}
                label="เลขที่สัญญา (Contract No.)"
                readOnly
                placeholder="-"
              />
              <Input
                name="supplierName"
                control={control}
                label="คู่สัญญา (Supplier)"
                readOnly
                placeholder="-"
              />
            </div>
          </div>

          {/* Section 2: ข้อมูลคำสั่ง (Order Details) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <FileText size={20} /> 2. รายละเอียดคำสั่ง (Order Details)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                name="orderNo"
                control={control}
                label="เลขที่คำสั่งแต่งตั้ง (Order No.)"
                required
                placeholder="เช่น 105/2568"
              />
              <DatePicker
                name="orderDate"
                control={control}
                label="วันที่ลงนามคำสั่ง (Order Date)"
                required
              />
            </div>
          </div>

          {/* Section 3: รายชื่อคณะกรรมการ (Committee Members) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
            <div className="flex justify-between items-center border-b pb-2 mb-4">
              <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2">
                <Users size={20} /> 3. รายชื่อคณะกรรมการ (Committee Members)
              </h4>
              <ActionBtn
                variant="secondary"
                type="button"
                onClick={() =>
                  append({ name: "", position: "", role: "member" })
                }
                className="text-xs"
              >
                เพิ่มรายชื่อ
              </ActionBtn>
            </div>

            <div className="rounded-lg border border-gray-200">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-700 uppercase font-semibold">
                  <tr>
                    <th className="px-4 py-3 w-10 text-center">#</th>
                    <th className="px-4 py-3 min-w-[200px]">
                      ชื่อ-สกุล (Name)
                    </th>
                    <th className="px-4 py-3 min-w-[200px]">
                      ตำแหน่งงาน (Job Title)
                    </th>
                    <th className="px-4 py-3 w-[200px]">หน้าที่ (Role)</th>
                    <th className="px-4 py-3 w-16 text-center">ลบ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {fields.map((item, index) => (
                    <tr key={item.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 text-center text-gray-500">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          name={`committeeMembers.${index}.name`}
                          control={control}
                          placeholder="ระบุชื่อ-สกุล..."
                          required
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          name={`committeeMembers.${index}.position`}
                          control={control}
                          placeholder="เช่น นักวิชาการพัสดุ..."
                          required
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Select
                          name={`committeeMembers.${index}.role`}
                          control={control}
                          required
                          options={[
                            {
                              label: "ประธานกรรมการ",
                              value: "chairman",
                            },
                            { label: "กรรมการ", value: "member" },
                            {
                              label: "กรรมการและเลขานุการ",
                              value: "secretary",
                            },
                          ]}
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        {fields.length > 1 && (
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Footer */}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center gap-2 text-sm text-blue-800">
              <User size={16} />
              <span>
                จำนวนกรรมการทั้งหมด: <strong>{fields.length}</strong> ท่าน
              </span>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
