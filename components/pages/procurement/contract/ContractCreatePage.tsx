"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import {
  Save,
  RotateCcw,
  FileSignature, // ไอคอนสัญญา
  Briefcase,
  Calendar,
  DollarSign,
  User,
  Printer,
  ChevronDown,
  Building2,
  ShieldCheck, // ไอคอนหลักประกัน
  Layers, // ไอคอนงวดงาน
  Plus,
  Trash2,
  AlertCircle,
} from "lucide-react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";
import TextArea from "@/components/form/input/TextArea";
import { mockRefPOs, getContractById } from "@/data/mockContract";

interface PageProps {
  editId?: string;
}

export default function ContractCreatePage({ editId }: PageProps) {
  const router = useRouter();
  const isEditMode = !!editId;
  const { control, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      poId: "",
      contractNo: "CON-68-XXX",
      contractDate: "",
      projectName: "",
      supplierName: "",
      contractAmount: 0,

      // Duration & Fine
      startDate: "", // วันเริ่มสัญญา
      endDate: "", // วันสิ้นสุดสัญญา
      fineRate: 0.1,
      warrantyYears: 1,

      // Guarantee (หลักประกัน)
      guaranteeType: "bank_guarantee",
      guaranteeNo: "",
      guaranteeAmount: 0,
      guaranteeBank: "",

      // Installments (งวดงาน)
      installments: [{ desc: "งวดที่ 1 ส่งมอบงาน...", amount: 0, dueDate: "" }],

      // Signatories
      employerSigner: "นายอนุกูล แหลมปัญญา", // ผู้ว่าจ้าง
      employeeSigner: "", // ผู้รับจ้าง
    },
  });

  const {
    fields: installmentFields,
    append: appendInst,
    remove: removeInst,
  } = useFieldArray({
    control,
    name: "installments",
  });

  const watchContractAmount = watch("contractAmount");
  const watchInstallments = watch("installments");
  const watchedPoId = watch("poId");

  // คำนวณยอดรวมงวดงาน
  const totalInstallmentAmount = (watchInstallments || []).reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );
  
  // Handle PO Selection with useEffect
  useEffect(() => { // For Create Mode
    if (watchedPoId) {
      const po = mockRefPOs.find((p) => p.id === watchedPoId);
      if (po) {
        setValue("projectName", po.projectName);
        setValue("supplierName", po.supplierName);
        setValue("contractAmount", po.amount);
        setValue("fineRate", po.fineRate);
        setValue("warrantyYears", po.warrantyYears);
        setValue("employeeSigner", "กรรมการผู้จัดการ (ตามหนังสือรับรอง)");
      }
    }
  }, [watchedPoId, setValue, isEditMode]);

  // Handle Edit Mode Data Fetching
  useEffect(() => {
    if (isEditMode) {
      const contractData = getContractById(editId);
      if (contractData) {
        setValue("poId", contractData.poId);
        setValue("contractNo", contractData.contractNo);
        setValue("contractDate", contractData.contractDate);
        setValue("projectName", contractData.projectName);
        setValue("supplierName", contractData.supplierName);
        setValue("contractAmount", contractData.contractAmount);
        setValue("startDate", contractData.startDate);
        setValue("endDate", contractData.endDate);
        setValue("fineRate", contractData.fineRate);
        setValue("warrantyYears", contractData.warrantyYears);
        setValue("guaranteeType", contractData.guaranteeType);
        setValue("guaranteeNo", contractData.guaranteeNo);
        setValue("guaranteeAmount", contractData.guaranteeAmount);
        setValue("installments", contractData.installments);
      }
    }
  }, [isEditMode, editId, setValue]);

  const handlePrint = () => {
    window.print();
  };

  const onSubmit = (data: any) => {
    console.log("Contract Data:", data);
    if (totalInstallmentAmount !== data.contractAmount) {
      alert(
        `คำเตือน: ยอดรวมงวดงาน (${totalInstallmentAmount.toLocaleString()}) ไม่ตรงกับมูลค่าสัญญา (${data.contractAmount.toLocaleString()})`
      );
      return;
    }
    alert(`บันทึกข้อมูลสัญญา ${isEditMode ? "แก้ไข" : "สร้างใหม่"} เรียบร้อยแล้ว`);
    router.push("/procurement/contract");
  };

  return (
    <>
      <PageContentLayout
        title={isEditMode ? "แก้ไขสัญญา" : "บันทึกสัญญาและบริหารงวดงาน"}
        actions={
          <>
            {isEditMode && (
              <ActionButton
                variant="ghost"
                icon={<Printer size={16} />}
                onClick={handlePrint}
              >
                พิมพ์สัญญา
              </ActionButton>
            )}
            {isEditMode ? (
              <ActionButton
                variant="secondary"
                icon={<RotateCcw size={16} />}
                onClick={() => router.back()}
              >
                ย้อนกลับ
              </ActionButton>
            ) : (
              <ActionButton
                variant="secondary"
                icon={<RotateCcw size={16} />}
                onClick={() => reset()}
              >
                ล้างข้อมูล
              </ActionButton>
            )}
            <ActionButton
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
              onClick={handleSubmit(onSubmit)}
            >
              {isEditMode ? "บันทึกการแก้ไข" : "บันทึก"}
            </ActionButton>
          </>
        }
      >
        <div className="space-y-6 print:hidden">
          {/* 1. ข้อมูลทั่วไปของสัญญา */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              <Briefcase size={20} /> 1. ข้อมูลทั่วไปของสัญญา (Contract Info)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Select
                  name="poId"
                  control={control}
                  label="อ้างอิงใบสั่งจ้าง/ผู้ชนะ (Ref. PO/Winner)"
                  required
                  disabled={isEditMode}
                  placeholder="-- เลือก PO หรือ ผู้ชนะการประมูล --"
                  options={mockRefPOs.map((p) => ({
                    label: `[${p.id}] ${p.projectName} (${p.supplierName})`,
                    value: p.id,
                  }))}
                />
              </div>
              <Input
                name="contractNo"
                control={control}
                label="เลขที่สัญญา (Contract No.)"
                required
                disabled={isEditMode}
              />
              <DatePicker
                name="contractDate"
                control={control}
                label="วันที่ลงนาม (Signing Date)"
                required
              />

              <div className="col-span-2">
                <Input
                  name="projectName"
                  control={control}
                  label="ชื่อโครงการ (Project Name)"
                  readOnly
                />
              </div>
              <div className="col-span-2">
                <Input
                  name="supplierName"
                  control={control}
                  label="คู่สัญญา (Contractor/Supplier)"
                  readOnly
                />
              </div>
              <Input
                name="contractAmount"
                control={control}
                label="มูลค่าสัญญา (Contract Value)"
                type="number"
                required
                decimalPlaces={2}
              />
            </div>
          </div>

          {/* 2. ระยะเวลาและหลักประกัน */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* ระยะเวลา & ค่าปรับ */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
                <Calendar size={20} /> 2. ระยะเวลาและเงื่อนไข
              </h4>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <DatePicker
                    name="startDate"
                    control={control}
                    label="วันเริ่มสัญญา"
                    required
                  />
                  <DatePicker
                    name="endDate"
                    control={control}
                    label="วันสิ้นสุดสัญญา"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    name="fineRate"
                    control={control}
                    label="ค่าปรับ (% ต่อวัน)"
                    type="number"
                    placeholder="0.10"
                  />
                  <Input
                    name="warrantyYears"
                    control={control}
                    label="รับประกัน (ปี)"
                    type="number"
                  />
                </div>
                <div className="p-3 bg-yellow-50 text-yellow-800 text-xs rounded border border-yellow-200 flex gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>
                    ระบบจะคำนวณค่าปรับอัตโนมัติเมื่อมีการส่งมอบงานล่าช้ากว่าวันสิ้นสุดสัญญา
                  </span>
                </div>
              </div>
            </div>

            {/* หลักประกันสัญญา */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
                <ShieldCheck size={20} /> 3. หลักประกันสัญญา (Guarantee)
              </h4>
              <div className="space-y-4">
                <Select
                  name="guaranteeType"
                  control={control}
                  label="ประเภทหลักประกัน"
                  options={[
                    {
                      label: "หนังสือค้ำประกันธนาคาร (Bank Guarantee)",
                      value: "bank_guarantee",
                    },
                    {
                      label: "เช็คที่ธนาคารสั่งจ่าย (Cashier Cheque)",
                      value: "cashier_cheque",
                    },
                    { label: "เงินสด (Cash)", value: "cash" },
                    { label: "พันธบัตรรัฐบาล", value: "government_bond" },
                  ]}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    name="guaranteeNo"
                    control={control}
                    label="เลขที่หนังสือค้ำประกัน"
                    required
                  />
                  <Input
                    name="guaranteeAmount"
                    control={control}
                    label="จำนวนเงิน (บาท)"
                    type="number"
                    required
                    decimalPlaces={2}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    name="exp"
                    control={control}
                    label="วันหมดอายุ (ถ้ามี)"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4. การแบ่งงวดงาน (สำคัญสำหรับตรวจรับ) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2">
                <Layers size={20} /> 4. แบ่งงวดงานและการจ่ายเงิน (Installment
                Plan)
              </h4>
              <ActionButton
                type="button"
                size="sm"
                icon={<Plus size={16} />}
                onClick={() => appendInst({ desc: "", amount: 0, dueDate: "" })}
              >
                เพิ่มงวดงาน
              </ActionButton>
            </div>

            <div className="overflow-x-auto border rounded-lg shadow-sm">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-4 py-3 w-14 text-center">งวดที่</th>
                    <th className="px-4 py-3">
                      รายละเอียดงวดงาน (Deliverables)
                    </th>
                    <th className="px-4 py-3 w-40 text-center">กำหนดส่งมอบ</th>
                    <th className="px-4 py-3 w-40 text-right">
                      จำนวนเงิน (บาท)
                    </th>
                    <th className="px-4 py-3 w-14 text-center">ลบ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {installmentFields.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-center font-bold text-[#003B71]">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          name={`installments.${index}.desc`}
                          control={control}
                          placeholder="ระบุรายละเอียดเนื้องานที่จะส่งมอบ..."
                        />
                      </td>
                      <td className="px-4 py-3">
                        <DatePicker
                          name={`installments.${index}.dueDate`}
                          control={control}
                        //   {...control.register(`installments.${index}.dueDate`)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          name={`installments.${index}.amount`}
                          control={control}
                          type="number"
                          decimalPlaces={2}
                          placeholder="0.00"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <ActionButton
                          variant="danger"
                          size="sm"
                          icon={<Trash2 size={16} />}
                          onClick={() => removeInst(index)}
                        />
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50 font-bold">
                    <td
                      colSpan={3}
                      className="px-4 py-3 text-right text-gray-700"
                    >
                      รวมมูลค่าทุกงวดงาน
                    </td>
                    <td
                      className={`px-4 py-3 text-right ${
                        totalInstallmentAmount !== watchContractAmount
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {totalInstallmentAmount.toLocaleString()}
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
            {totalInstallmentAmount !== watchContractAmount && (
              <p className="text-red-500 text-xs mt-2 text-right">
                * ยอดรวมงวดงานยังไม่ตรงกับมูลค่าสัญญา กรุณาตรวจสอบ
              </p>
            )}
          </div>

          {/* 5. ผู้มีอำนาจลงนาม */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-bold text-[#003B71] border-b pb-3 mb-4 flex items-center gap-2">
              <User size={20} /> 5. ผู้ลงนามในสัญญา (Signatories)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                name="employerSigner"
                control={control}
                label="ผู้ว่าจ้าง (Employer Signer)"
                required
              />
              <Input
                name="employeeSigner"
                control={control}
                label="ผู้รับจ้าง (Contractor Signer)"
                required
              />
            </div>
          </div>
        </div>
      </PageContentLayout>

      {/* -------------------------------------------------------------------------- */}
      {/* PRINT LAYOUT (สัญญาจ้าง - แบบย่อ)                                         */}
      {/* -------------------------------------------------------------------------- */}
      <div className="hidden print:block print:w-full bg-white text-black text-sm leading-relaxed p-12">
        <div className="text-center mb-8">
          <div className="font-bold text-2xl mb-2">
            บันทึกข้อตกลง / สัญญาจ้าง
          </div>
          <p>เลขที่ {watch("contractNo")}</p>
        </div>

        <div className="text-justify space-y-4 leading-7">
          <p>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; สัญญาฉบับนี้ทำขึ้น
            ณ <strong>องค์การจัดการน้ำเสีย</strong> เมื่อวันที่{" "}
            <strong>{watch("contractDate")}</strong> ระหว่าง
            <strong>{watch("employerSigner")}</strong>{" "}
            ซึ่งต่อไปในสัญญานี้เรียกว่า "ผู้ว่าจ้าง" ฝ่ายหนึ่ง กับ
            <strong>{watch("supplierName")}</strong> ซึ่งต่อไปในสัญญานี้เรียกว่า
            "ผู้รับจ้าง" อีกฝ่ายหนึ่ง
          </p>
          <p>คู่สัญญาได้ตกลงกันมีข้อความดังต่อไปนี้</p>
          <p>
            <strong>ข้อ 1.</strong>{" "}
            ผู้ว่าจ้างตกลงจ้างและผู้รับจ้างตกลงรับจ้างทำงาน{" "}
            <strong>{watch("projectName")}</strong>
            เป็นจำนวนเงินทั้งสิ้น{" "}
            <strong>{watch("contractAmount")?.toLocaleString()} บาท</strong>
          </p>
          <p>
            <strong>ข้อ 2.</strong>{" "}
            ผู้รับจ้างรับรองว่าจะทำงานให้แล้วเสร็จภายในวันที่{" "}
            <strong>{watch("endDate")}</strong>
            หากทำงานไม่แล้วเสร็จตามกำหนด
            ผู้รับจ้างยินยอมให้ปรับเป็นรายวันในอัตราร้อยละ{" "}
            <strong>{watch("fineRate")}</strong> ของวงเงินค่าจ้าง
          </p>
          <p>
            <strong>ข้อ 3.</strong> การจ่ายเงินค่าจ้างจะแบ่งจ่ายเป็น{" "}
            <strong>{installmentFields.length} งวด</strong> ดังนี้:
          </p>
          <div className="pl-8">
            {installmentFields.map((inst, idx) => (
              <p key={inst.id}>
                - งวดที่ {idx + 1}: {inst.desc} เป็นเงิน{" "}
                {Number(inst.amount).toLocaleString()} บาท
              </p>
            ))}
          </div>
          <p>
            สัญญานี้ทำขึ้นสองฉบับ มีข้อความถูกต้องตรงกัน
            คู่สัญญาได้อ่านและเข้าใจข้อความโดยละเอียดตลอดแล้ว
            จึงได้ลงลายมือชื่อไว้เป็นสำคัญต่อหน้าพยาน
          </p>
        </div>

        <div className="mt-20 flex justify-between px-8">
          <div className="text-center w-5/12">
            <div className="border-b border-dotted border-black h-8 mb-2"></div>
            <p>({watch("employerSigner")})</p>
            <p>ผู้ว่าจ้าง</p>
          </div>
          <div className="text-center w-5/12">
            <div className="border-b border-dotted border-black h-8 mb-2"></div>
            <p>({watch("employeeSigner")})</p>
            <p>ผู้รับจ้าง</p>
          </div>
        </div>
        <div className="mt-12 flex justify-between px-8">
          <div className="text-center w-5/12">
            <div className="border-b border-dotted border-black h-8 mb-2"></div>
            <p>(..................................................)</p>
            <p>พยาน</p>
          </div>
          <div className="text-center w-5/12">
            <div className="border-b border-dotted border-black h-8 mb-2"></div>
            <p>(..................................................)</p>
            <p>พยาน</p>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 2cm;
          }
          body * {
            visibility: hidden;
          }
          .print\\:block,
          .print\\:block * {
            visibility: visible;
          }
          .print\\:block {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
          }
          nav,
          header,
          footer {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
