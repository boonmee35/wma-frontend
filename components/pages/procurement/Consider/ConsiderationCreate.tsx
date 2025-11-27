"use client";
import React, { useState, useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import DropzoneInput from "@/components/form/input/DropZone";
import {
  Save,
  RotateCcw,
  Award,
  FileText,
  Users,
  Plus,
  Trash2,
  DollarSign,
  Printer,
} from "lucide-react";

// --- Mock Data: ประกาศเชิญชวนที่ปิดรับซองแล้ว ---
const mockAnnouncements = [
  {
    id: "ANN-68-015",
    subject: "จัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    method: "e-bidding",
    budget: 2800000,
    medianPrice: 2800000,
    medianPriceMin: 2750000,
    medianPriceMax: 2850000,
    department: "ฝ่ายเทคโนโลยีสารสนเทศ",
    openingDate: "2024-11-25",
    committeeMembers: [
      { name: "นายวิชัย ชัยชนะ", position: "ประธานกรรมการตรวจรับพัสดุ" },
      { name: "นางสาวสมศรี มีสุข", position: "นักวิชาการพัสดุ" },
      { name: "นายสมศักดิ์ สามารถ", position: "เจ้าหน้าที่บริหารงานทั่วไป" },
    ],
  },
  {
    id: "ANN-68-016",
    subject: "จัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1/2568",
    method: "e-bidding",
    budget: 1200000,
    medianPrice: 1180000,
    medianPriceMin: 1150000,
    medianPriceMax: 1210000,
    department: "ฝ่ายบริหารทั่วไป",
    openingDate: "2024-11-26",
    committeeMembers: [
      { name: "นายเก่งกาจ กล้าหาญ", position: "ประธานกรรมการ" },
      { name: "นางสาวงามตา ตาสวย", position: "กรรมการ" },
    ],
  },
];

export default function ConsiderationCreate() {
  const { control, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      announcementId: "",

      // Project Info (Auto-fill)
      projectName: "",
      method: "",
      budget: 0,
      medianPrice: 0,
      medianPriceMin: 0,
      medianPriceMax: 0,

      // Bidders List
      bidders: [
        {
          name: "",
          offeredPrice: 0,
          technicalResult: "pass",
          status: "pending",
          reason: "",
        },
      ],

      // Final Result
      winnerName: "",
      winningPrice: 0,
      reason:
        "เป็นผู้มีคุณสมบัติถูกต้องครบถ้วน และเสนอราคาต่ำสุด ภายในวงเงินงบประมาณ",

      // Committee
      committeeMembers: [{}],
    },
  });

  const {
    fields: bidderFields,
    append: appendBidder,
    remove: removeBidder,
  } = useFieldArray({
    control,
    name: "bidders",
  });

  const {
    fields: committeeFields,
    append: appendCommittee,
    remove: removeCommittee,
  } = useFieldArray({
    control,
    name: "committeeMembers",
  });

  const watchAnnouncementId = watch("announcementId");
  const watchBidders = watch("bidders");
  const watchWinnerName = watch("winnerName");

  // --- Effects ---

  // Auto-fill project data when an announcement is selected
  useEffect(() => {
    const ann = mockAnnouncements.find((a) => a.id === watchAnnouncementId);
    if (ann) {
      setValue("projectName", ann.subject);
      setValue(
        "method",
        ann.method === "e-bidding"
          ? "วิธีประกวดราคาอิเล็กทรอนิกส์ (e-bidding)"
          : ann.method
      );
      setValue("budget", ann.budget);
      setValue("medianPrice", ann.medianPrice);
      setValue("medianPriceMin", ann.medianPriceMin);
      setValue("medianPriceMax", ann.medianPriceMax);
      setValue("committeeMembers", ann.committeeMembers); // Auto-fill committee
    } else {
      // Clear fields if no announcement is selected
      setValue("projectName", "");
      setValue("method", "");
      setValue("budget", 0);
      setValue("medianPrice", 0);
      setValue("medianPriceMin", 0);
      setValue("medianPriceMax", 0);
      setValue("committeeMembers", [{}]); // Reset committee
    }
  }, [watchAnnouncementId, setValue]);

  // Auto-fill winning price when a winner is selected
  useEffect(() => {
    if (watchWinnerName) {
      const winner = watchBidders.find((b) => b.name === watchWinnerName);
      if (winner) {
        setValue("winningPrice", winner.offeredPrice);
      }
    } else {
      setValue("winningPrice", 0);
    }
  }, [watchWinnerName, watchBidders, setValue]);

  const onSubmit = (data: any) => {
    console.log("Consideration Data:", data);
    alert("บันทึกผลการพิจารณาเรียบร้อยแล้ว");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContentLayout
        title="บันทึกผลพิจารณา"
        actions={
          <div className="flex items-center gap-2">
            {/* <ActionBtn
              type="button"
              variant="ghost"
              icon={<Printer size={16} />}
            >
              พิมพ์รายงาน
            </ActionBtn> */}
            <ActionBtn
              type="button"
              variant="secondary"
              icon={<RotateCcw size={16} />}
              onClick={() => reset()}
            >
              ล้างข้อมูล
            </ActionBtn>
            <ActionBtn
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
            >
              บันทึกผล
            </ActionBtn>
          </div>
        }
      >
        <div className="max-w-6xl mx-auto p-6 space-y-6">
          {/* 1. อ้างอิงโครงการ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              1. ข้อมูลโครงการ (Project Info)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2 bg-blue-50 p-4 rounded-lg border border-blue-100">
                <Select
                  name="announcementId"
                  control={control}
                  label="อ้างอิงประกาศเชิญชวน (Ref. Announcement)"
                  required
                  placeholder="-- เลือกประกาศที่เปิดซองแล้ว --"
                  options={mockAnnouncements.map((a) => ({
                    label: `[${a.id}] ${a.subject} (เปิดซอง: ${a.openingDate})`,
                    value: a.id,
                  }))}
                />
              </div>
              <div className="col-span-2">
                <Input
                  name="projectName"
                  control={control}
                  label="ชื่อโครงการ"
                  disabled
                />
              </div>
              <Input
                name="method"
                control={control}
                label="วิธีจัดหา"
                disabled
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  name="budget"
                  control={control}
                  label="งบประมาณ (บาท)"
                  type="number"
                  disabled
                />
                <Input
                  name="medianPrice"
                  control={control}
                  label="ราคากลาง (บาท)"
                  type="number"
                  disabled
                />
                <Input
                  name="medianPriceMin"
                  control={control}
                  label="ราคาต่ำสุดที่สืบได้ (บาท)"
                  type="number"
                  disabled
                />
                <Input
                  name="medianPriceMax"
                  control={control}
                  label="ราคาสูงสุดที่สืบได้ (บาท)"
                  type="number"
                  disabled
                />
              </div>
            </div>
          </div>

          {/* 2. รายชื่อผู้เสนอราคา */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2">
                <Users size={20} /> 2. รายชื่อผู้ยื่นข้อเสนอ (List of Bidders)
              </h4>
              <ActionBtn
                type="button"
                size="sm"
                icon={<Plus size={16} />}
                onClick={() =>
                  appendBidder({
                    name: "",
                    offeredPrice: 0,
                    technicalResult: "pass",
                    status: "pending",
                    reason: "",
                  })
                }
              >
                เพิ่มรายชื่อ
              </ActionBtn>
            </div>

            <div className="overflow-x-auto border rounded-lg shadow-sm">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-4 py-3 w-10 text-center">#</th>
                    <th className="px-4 py-3 min-w-[250px]">
                      ชื่อผู้ยื่นข้อเสนอ (Bidder Name)
                    </th>
                    <th className="px-4 py-3 min-w-[300px]">
                      เหตุผลประกอบการพิจารณา (Reason)
                    </th>
                    <th className="px-4 py-3 text-right w-[180px]">
                      ราคาที่เสนอ (บาท)
                    </th>
                    <th className="px-4 py-3 text-center w-[150px]">
                      ผลทางเทคนิค
                    </th>
                    <th className="px-4 py-3 w-10 text-center">ลบ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bidderFields.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-center">{index + 1}</td>
                      <td className="px-4 py-3">
                        <Input
                          name={`bidders.${index}.name`}
                          control={control}
                          placeholder="ระบุชื่อบริษัท/หจก."
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          name={`bidders.${index}.reason`}
                          control={control}
                          placeholder="เช่น คุณสมบัติครบถ้วน, ราคาต่ำสุด"
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Input
                          name={`bidders.${index}.offeredPrice`}
                          control={control}
                          type="number"
                          decimalPlaces={2}
                          placeholder="0.00"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Select
                          name={`bidders.${index}.technicalResult`}
                          control={control}
                          options={[
                            { label: "ผ่าน (Pass)", value: "pass" },
                            { label: "ไม่ผ่าน (Fail)", value: "fail" },
                          ]}
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <ActionBtn
                          variant="danger"
                          size="sm"
                          icon={<Trash2 size={16} />}
                          onClick={() => removeBidder(index)}
                        />
                      </td>
                    </tr>
                  ))}
                  {bidderFields.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-8 text-center text-gray-400 italic"
                      >
                        ยังไม่มีรายชื่อผู้เสนอราคา กรุณากด "เพิ่มรายชื่อ"
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. สรุปผลการคัดเลือก (Winner) */}
          <div className="bg-white p-6 rounded-xl border border-green-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Award size={100} className="text-green-500" />
            </div>
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              <Award size={20} className="text-green-600" /> 3.
              ผลการพิจารณาคัดเลือก (Selection Result)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Select
                  name="winnerName"
                  control={control}
                  label="ผู้ชนะการเสนอราคา (Selected Winner)"
                  required
                  placeholder="-- เลือกผู้ชนะจากรายชื่อ --"
                  // Create options from entered bidders who passed
                  options={watchBidders
                    .filter((b: any) => b.name && b.technicalResult === "pass")
                    .map((b: any) => ({
                      label: `${b.name} (เสนอราคา: ${Number(
                        b.offeredPrice
                      ).toLocaleString()})`,
                      value: b.name,
                    }))}
                />
              </div>
              <Input
                name="winningPrice"
                control={control}
                label="ราคาที่ตกลงจ้าง (Final Price)"
                type="number"
                required
                decimalPlaces={2}
              />
              <div className="col-span-2">
                <TextArea
                  name="reason"
                  control={control}
                  label="เหตุผลที่คัดเลือก (Reason for Selection)"
                  required
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* 4. คณะกรรมการพิจารณาผล */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2">
                <Users size={20} /> 4. คณะกรรมการพิจารณาผล (Committee)
              </h4>
            </div>
            <div className="space-y-3">
              {committeeFields.map((item, index) => (
                <div
                  key={item.id}
                  className="flex gap-4 items-end bg-gray-50 p-3 rounded-lg border border-gray-100"
                >
                  <div className="w-8 pt-2 text-center text-gray-500 font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <Input
                      name={`committeeMembers.${index}.name`}
                      control={control}
                      label="ชื่อ-สกุล"
                      disabled
                      placeholder="ชื่อกรรมการ"
                    />
                  </div>
                  <div className="flex-1">
                    <Input
                      name={`committeeMembers.${index}.position`}
                      control={control}
                      label="ตำแหน่ง"
                      disabled
                      placeholder="เช่น ประธานกรรมการ"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. เอกสารแนบ */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              <FileText size={20} /> 5. เอกสารประกอบการพิจารณา (Attachments)
            </h4>
            <DropzoneInput
              name="attachments"
              control={control}
              label="แนบไฟล์บันทึกรายงานผลและใบเสนอราคา (PDF)"
              hint="เช่น บันทึกรายงานผลการพิจารณา, ใบเสนอราคาของผู้ชนะ, ตารางเปรียบเทียบราคา"
            />
          </div>
        </div>
      </PageContentLayout>
    </form>
  );
}
