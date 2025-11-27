"use client";
import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Save,
  RotateCcw,
  Wallet,
  CheckSquare,
  MousePointer2,
  Square,
  ChevronDown,
} from "lucide-react";
import ActionBtn from "@/components/buttons/ActionBtn";
import Select from "@/components/form/Select";
import Input from "@/components/form/input/InputField";

import { getPlanById } from "@/data/mockPlans";
import { mockPrs } from "@/data/mockPrs";

const procurementSteps = [
  "1. ขออนุมัติในหลักการดำเนินการจัดซื้อจัดจ้าง",
  "2. ออกแบบ/จัดทำข้อกำหนดและขอบเขตของงาน (TOR)",
  "3. แต่งตั้งคณะกรรมการ (กำหนดราคากลาง/พิจารณาผล/ตรวจรับ)",
  "4. เผยแพร่ประกาศประกวดราคา (e-bidding / e-market)",
  "5. ยื่นข้อเสนอ / เปิดซอง / พิจารณาผลการจัดซื้อจัดจ้าง",
  "6. อนุมัติสั่งซื้อสั่งจ้าง / ประกาศผู้ชนะการเสนอราคา",
  "7. ลงนามในสัญญา / ใบสั่งซื้อสั่งจ้าง (PO)",
  "8. เริ่มลงมือปฏิบัติงาน / บริหารสัญญา",
  "9. ส่งมอบงาน (งวดงานหรือส่งมอบทั้งหมด)",
  "10. ตรวจรับพัสดุ / ลงนามตรวจรับ",
  "11. เบิกจ่ายเงิน (Disbursement)",
  "12. คืนหลักประกันสัญญา (เมื่อครบกำหนด)",
];

const months = [
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
];

interface Props {
  id: string;
}

export default function EditPlan({ id }: Props) {
  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      fiscalYear: "2568",
      prRef: "", // Changed from budgetRef
      projectName: "",
      amount: "",
      method: "e-Bidding",
      planData: {} as Record<string, boolean>,
      actualData: {} as Record<string, boolean>,
    },
  });

  // --- State & Watch ---
  const [selectedBudget, setSelectedBudget] = useState<any>(null);
  const watchPrRef = watch("prRef"); // Changed from watchBudgetRef
  console.log("watchPrRef", watchPrRef)
  const watchPlanData = watch("planData");
  const watchActualData = watch("actualData");

  // State สำหรับเก็บยอดเงินที่เบิกจ่ายแยกตามเดือน (key: "step-month")
  const [disbursementData, setDisbursementData] = useState<
    Record<string, number>
  >({});

  // โหมดการทำงาน: 'plan' = ติ๊กแผน, 'actual' = ติ๊กผล
  const [editMode, setEditMode] = useState<"plan" | "actual">("plan");

  // --- Simulate Fetch Data on Mount ---
  useEffect(() => {
    console.log(`Fetching data for plan ID: ${id}`);
    const planData = getPlanById(id);

    if (planData) {
      // ตั้งค่า form ด้วยข้อมูลที่ดึงมา
      // หมายเหตุ: disbursementData ไม่ได้อยู่ใน useForm โดยตรง จึงต้องแยก set state
      const { disbursementData: initialDisbursement, ...formData } = planData;

      // 1. Reset Form Data
      reset(formData as any);

      // 2. Set Disbursement State
      setDisbursementData(initialDisbursement);
    }
  }, [id, reset]);

  // Update Budget Info
  // When a PR is selected, set the selectedBudget state for display
  useEffect(() => {
    const selectedPr = mockPrs.find((pr) => pr.id === watchPrRef);
    if (selectedPr) {
      setSelectedBudget({
        label: `[${selectedPr.id}] ${selectedPr.subject}`,
        amount: parseFloat(watch("amount") || "0"), // Use the amount from the form itself
        remain: selectedPr.budgetAmount, // Use budgetAmount for remaining display
      });
    }
  }, [watchPrRef, watch]);

  // ค้นหาเดือนทั้งหมดที่มีการติ๊กช่อง "เบิกจ่ายเงิน" (ขั้นตอนที่ 11)
  const disbursementMonths = Object.keys(watchActualData || {})
    .filter((key) => key.startsWith("10-") && watchActualData?.[key])
    .map((key) => parseInt(key.split("-")[1]));

  // คำนวณยอดเบิกจ่ายรวม
  const totalDisbursedAmount = Object.values(disbursementData).reduce(
    (sum, amount) => sum + amount,
    0
  );

  const onSubmit = (data: any) => {
    const finalData = { ...data, disbursementData };
    console.log("Submitted Data:", finalData);
    alert("บันทึกข้อมูลแผนและผลเรียบร้อยแล้ว");
  };

  // --- Helper Components สำหรับแสดง Cell ---
  const renderCell = (stepIdx: number, monthIdx: number) => {
    const key = `${stepIdx}-${monthIdx}`;

    // ดึงค่าจาก watch โดยตรงเพื่อให้ UI อัปเดตทันที
    const isPlan = watchPlanData?.[key] || false;
    const isActual = watchActualData?.[key] || false;

    const handleCellClick = () => {
      if (editMode === "plan") {
        setValue(`planData.${key}`, !isPlan);
      } else {
        setValue(`actualData.${key}`, !isActual);
      }
    };

    return (
      <div className="w-full h-12 flex items-center justify-center">
        <div
          onClick={handleCellClick}
          className={`
            relative w-8 h-8 cursor-pointer transition-all duration-200 rounded-md
            flex items-center justify-center group
            ${
              editMode === "plan"
                ? "hover:bg-gray-200 ring-1 ring-transparent hover:ring-gray-300"
                : "hover:bg-green-100 ring-1 ring-transparent hover:ring-green-300"
            }
          `}
        >
          {/* Layer 0: กรอบจางๆ (Base) */}
          <Square
            size={24}
            className="absolute text-gray-200 group-hover:text-gray-300"
          />

          {/* Layer 1: แผน (Plan) - สีเทา */}
          {isPlan && (
            <div
              className={`
                absolute w-[20px] h-[20px] rounded-[4px] shadow-sm flex items-center justify-center
                bg-gray-500 text-white transition-opacity duration-300
                ${isActual ? "opacity-40" : "opacity-100"} 
              `}
              title="แผนงาน (Plan)"
            ></div>
          )}

          {/* Layer 2: ผล (Actual) - สีเขียว */}
          {isActual && (
            <div className="absolute z-10 drop-shadow-md animate-in zoom-in duration-200">
              <CheckSquare
                size={26}
                className="text-green-600 bg-white rounded-md"
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Header Layout */}
        <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 truncate">
              แก้ไขแผนจัดซื้อจัดจ้าง (Edit Annual Plan)
            </h1>
            <div className="flex items-center gap-3">
              <ActionBtn
                type="button"
                variant="secondary"
                icon={<RotateCcw size={16} />}
                onClick={() => reset()} // Reset จะกลับไปค่า defaultValues หรือค่าที่ reset ล่าสุด
              >
                ล้างข้อมูล
              </ActionBtn>
              <ActionBtn
                type="submit"
                variant="primary"
                icon={<Save size={16} />}
              >
                บันทึกการแก้ไข
              </ActionBtn>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-6 p-6">
          {/* --- Section 1: อ้างอิงงบประมาณ --- */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4 flex items-center gap-2">
              <Wallet size={20} /> 1. อ้างอิงงบประมาณ (Budget Source)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                name="fiscalYear"
                control={control}
                label="ปีงบประมาณ"
                options={[
                  { label: "2568", value: "2568" },
                  { label: "2567", value: "2567" },
                ]}
              />
              <Select
                name="prRef"
                control={control}
                label="เลือกโครงการ/รายการ (จากบันทึกคำขอ PR) *"
                required
                options={mockPrs.map((pr) => ({
                  label: `[${pr.id}] ${pr.subject}`,
                  value: pr.id,
                }))}
                placeholder="-- ค้นหาจากเลขที่ PR หรือชื่อเรื่อง --"
              />
            </div>
            {selectedBudget && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100 flex justify-between items-center animate-in fade-in">
                <div>
                  <p className="text-sm text-gray-500">รายการงบประมาณ</p>
                  <p className="font-bold text-[#003B71]">
                    {selectedBudget.label}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">
                    วงเงินคงเหลือที่ใช้ได้
                  </p>
                  <p className="text-xl font-bold text-green-600">
                    {selectedBudget.remain.toLocaleString()} บาท
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* --- Section 2: รายละเอียดแผนงาน --- */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-2 mb-4">
              2. รายละเอียดแผนงาน
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Input
                  name="projectName"
                  control={control}
                  label="ชื่อรายการที่ซื้อ/จ้าง (Subject) *"
                  required
                  placeholder="ระบุชื่อเครื่องคอมพิวเตอร์..."
                />
              </div>
              <div>
                <Input
                  name="amount"
                  control={control}
                  label="วงเงินงบประมาณตามแผน (บาท) *"
                  type="number"
                  required
                  decimalPlaces={2}
                />
                <p className="text-xs text-gray-400 mt-1">
                  * ต้องไม่เกินวงเงินคงเหลือของงบประมาณ
                </p>
              </div>
              <div>
                <Select
                  name="method"
                  control={control}
                  label="วิธีจัดหา (คาดการณ์) *"
                  required
                  options={[
                    { label: "e-Bidding", value: "e-Bidding" },
                    { label: "เฉพาะเจาะจง", value: "spec" },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* --- Section 3: แผน-ผล (Plan vs Actual Table) --- */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center border-b pb-4 mb-4 gap-4">
              <h4 className="font-bold text-[#003B71] text-xl">
                แผน-ผล การปฏิบัติงานจัดซื้อจัดจ้าง
              </h4>

              <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-lg border">
                <span className="text-sm font-semibold text-gray-600 flex items-center gap-2">
                  <MousePointer2 size={16} /> โหมดการแก้ไข:
                </span>

                {/* Toggle Button */}
                <div className="flex bg-white rounded-md border overflow-hidden shadow-sm">
                  <button
                    type="button"
                    onClick={() => setEditMode("plan")}
                    className={`px-4 py-1.5 text-sm font-medium flex items-center gap-2 transition-colors ${
                      editMode === "plan"
                        ? "bg-gray-600 text-white"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-4 h-4 bg-gray-400 rounded-sm border border-white"></div>{" "}
                    แผน (Plan)
                  </button>
                  <div className="w-px bg-gray-200"></div>
                  <button
                    type="button"
                    onClick={() => setEditMode("actual")}
                    className={`px-4 py-1.5 text-sm font-medium flex items-center gap-2 transition-colors ${
                      editMode === "actual"
                        ? "bg-green-600 text-white"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <CheckSquare size={16} /> ผล (Actual)
                  </button>
                </div>
              </div>

              <div className="flex gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-gray-500 rounded-sm"></div> แผนงาน
                  (Plan)
                </div>
                <div className="flex items-center gap-1">
                  <CheckSquare size={18} className="text-green-600" /> ผลงานจริง
                  (Actual)
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto pb-4">
              <table className="w-full text-sm border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-blue-50/50 text-gray-700 text-xs font-semibold">
                    <th className="p-3 border-b border-r border-gray-200 text-left w-1/3 min-w-[300px]">
                      ขั้นตอนการปฏิบัติงานจัดซื้อ/จัดจ้าง
                    </th>
                    <th
                      className="p-2 border-b border-r border-gray-200 text-center font-bold text-[#003B71]"
                      colSpan={12}
                    >
                      ปีงบประมาณ {watch("fiscalYear")}
                    </th>
                  </tr>
                  <tr className="bg-gray-50 text-gray-600 text-xs font-medium sticky top-0 z-20">
                    <th className="p-2 border-r border-b border-gray-200"></th>
                    {months.map((m, i) => (
                      <th
                        key={i}
                        className={`p-2 border-b border-r border-gray-200 text-center w-[5%] min-w-[50px] ${
                          i % 3 === 2 ? "bg-gray-100/50" : ""
                        }`}
                      >
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {procurementSteps.map((step, stepIdx) => (
                    <tr
                      key={stepIdx}
                      className="hover:bg-gray-50 transition-colors border-b border-gray-100"
                    >
                      <td className="p-3 border-r border-gray-100 text-gray-700 text-xs">
                        {step}
                      </td>
                      {months.map((_, monthIdx) => (
                        <td
                          key={monthIdx}
                          className={`p-0 border-r border-gray-100 text-center relative ${
                            monthIdx % 3 === 2 ? "bg-gray-50/30" : ""
                          }`}
                        >
                          {renderCell(stepIdx, monthIdx)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer Summary */}
            <div className="mt-6 flex justify-end border-t pt-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 w-full md:w-2/5 text-sm space-y-3">
                {disbursementMonths.length > 0 && (
                  <div className="space-y-3 animate-in fade-in">
                    {disbursementMonths.map((monthIndex) => (
                      <div key={monthIndex}>
                        <label className="block text-sm font-medium mb-1 text-gray-700">
                          จำนวนเงินที่เบิกจ่ายจริง (เดือน {months[monthIndex]})
                        </label>
                        <input
                          type="number"
                          value={disbursementData[`10-${monthIndex}`] || ""}
                          onChange={(e) =>
                            setDisbursementData((prev) => ({
                              ...prev,
                              [`10-${monthIndex}`]:
                                parseFloat(e.target.value) || 0,
                            }))
                          }
                          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71] focus:outline-none text-right font-bold"
                          placeholder="0.00"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {selectedBudget ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">งบประมาณโครงการ:</span>
                      <span className="font-bold text-gray-800">
                        {selectedBudget.amount.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        เบิกจ่ายแล้ว (Actual):
                      </span>
                      <span className="font-bold text-green-700">
                        {totalDisbursedAmount.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                        })}
                        {selectedBudget.amount > 0 &&
                          ` (${(
                            (totalDisbursedAmount / selectedBudget.amount) *
                            100
                          ).toFixed(2)}%)`}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-gray-300 pt-2">
                      <span className="text-gray-600">คงเหลือ:</span>
                      <span className="font-bold text-[#003B71] text-base">
                        {(
                          selectedBudget.amount - totalDisbursedAmount
                        ).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="text-center text-gray-500">
                    กรุณาเลือกโครงการ/รายการงบประมาณ
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
