"use client";
import React, { useRef, useEffect, useState } from "react";
import { Printer } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { getPoById, PurchaseOrder } from "@/data/mockPo";
import { bahttext } from "bahttext";
import Image from "next/image";
import { Sarabun } from "next/font/google";

const sarabunFont = Sarabun({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["thai", "latin"],
  display: "swap",
});

const getThaiBahtText = (amount: number | string): string => {
  return bahttext(amount);
};

export default function PurchaseOrderPrintPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  const [poData, setPoData] = useState<PurchaseOrder | null>(null);
  const [showPrRef, setShowPrRef] = useState(true);

  useEffect(() => {
    if (id) {
      const data = getPoById(String(id));
      if (data) {
        setPoData(data);
        // ตั้งค่าเริ่มต้นให้แสดง PR ถ้ามีข้อมูลอยู่
        setShowPrRef(!!data.refPrId);
      } else {
        alert("ไม่พบข้อมูลใบสั่งซื้อ");
        router.back();
      }
    }
  }, [id, router, setShowPrRef]);

  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  if (!poData) {
    return (
      <div className="flex h-screen items-center justify-center">
        กำลังโหลดข้อมูล...
      </div>
    );
  }

  const {
    subtotal = 0,
    vat = 0,
    grandTotal = 0,
  } = poData.items.reduce(
    (acc, item) => {
      const itemTotal = item.qty * item.price;
      acc.subtotal += itemTotal;
      return acc;
    },
    { subtotal: 0, vat: 0, grandTotal: 0 }
  );

  const calculatedVat = subtotal * 0.07;
  const calculatedGrandTotal = subtotal + calculatedVat;

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center print:p-0 print:bg-white">
      {/* --- Toolbar (จะไม่แสดงตอน Print) --- */}
      <div className="w-full max-w-[210mm] flex justify-between items-center mb-6 print:hidden">
        <h2 className="text-lg font-bold text-gray-700">
          ตัวอย่างเอกสารก่อนพิมพ์
        </h2>
        <div className="flex items-center gap-4">
          {/* Checkbox for toggling PR reference */}
          {poData.refPrId && (
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showPrRef}
                onChange={(e) => setShowPrRef(e.target.checked)}
                className="w-4 h-4 rounded text-[#003B71] focus:ring-[#003B71] border-gray-300"
              />
              แสดงเลขที่อ้างอิง PR
            </label>
          )}

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-[#003B71] text-white rounded-lg shadow-md hover:bg-[#002a52] transition-colors"
          >
            <Printer size={18} /> สั่งพิมพ์เอกสาร
          </button>
        </div>
      </div>

      {/* --- A4 Paper Container --- */}
      <div
        id="printable-paper"
        ref={printRef}
        // แก้ไข: เปลี่ยน print:fixed กลับเป็น print:absolute เพื่อไม่ให้มันทำซ้ำทุกหน้า
        // แก้ไข: ยังคง print:overflow-hidden ไว้ เพื่อตัดส่วนเกินท้ายกระดาษทิ้ง
        className={`${sarabunFont.className} bg-white shadow-2xl print:shadow-none w-[210mm] min-h-[297mm] flex flex-col p-[20mm] text-black text-sm relative print:w-[210mm] print:absolute print:top-0 print:left-0 print:h-[297mm] print:overflow-hidden`}
      >
        {/* 1. Header */}
        <div className="flex justify-between items-start border-b-2 border-gray-800 pb-4 mb-6">
          <div className="flex items-start gap-4">
            <Image
              src="/assets/images/wma-fulll.png"
              alt="WMA Logo"
              width={80}
              height={80}
              className="object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-[#003B71]">
                องค์การจัดการน้ำเสีย
              </h1>
              <p className="text-xs text-gray-600">
                333 อาคารเล้าเป้งง้วน 1 ชั้น 23 ถนนวิภาวดีรังสิต <br />
                แขวงจอมพล เขตจตุจักร กรุงเทพมหานคร 10900 <br />
                โทรศัพท์: 0-2273-8530-4 โทรสาร: 0-2273-8577
              </p>
              <p className="text-xs text-gray-600 mt-1">
                เลขประจำตัวผู้เสียภาษี: 0994000165391
              </p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold uppercase tracking-wide text-gray-800">
              ใบสั่งซื้อ/สั่งจ้าง
            </h2>
            <h3 className="text-lg text-gray-500 font-semibold uppercase">
              Purchase Order
            </h3>
            <div className="mt-2 border-2 border-gray-300 p-2 rounded text-center min-w-[150px]">
              <p className="text-xs text-gray-500">ต้นฉบับ / Original</p>
            </div>
          </div>
        </div>

        {/* 2. Info Section */}
        <div className="grid grid-cols-2 gap-8 mb-6">
          <div className="border rounded-lg p-4">
            <h4 className="font-bold border-b pb-1 mb-2 text-gray-700">
              ผู้ขาย (Vendor)
            </h4>
            <p className="font-bold text-lg">{poData.vendor.name}</p>
            <p className="text-gray-600">{poData.vendor.address}</p>
            <div className="mt-2 text-xs text-gray-500 space-y-1">
              <p>
                <strong>เลขประจำตัวผู้เสียภาษี:</strong> {poData.vendor.taxId}
              </p>
            </div>
          </div>

          <div className="border rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">เลขที่เอกสาร (PO No.):</span>
              <span className="font-bold">{poData.poNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">วันที่ (Date):</span>
              <span>{new Date(poData.poDate).toLocaleDateString("th-TH")}</span>
            </div>
            {poData.refPrId && showPrRef && (
              <div className="flex justify-between">
                <span className="text-gray-500">อ้างอิงใบขอซื้อ (Ref PR):</span>
                <span className="font-bold">{poData.refPrId}</span>
              </div>
            )}
            <div className="border-t my-2"></div>
            <div className="flex justify-between">
              <span className="text-gray-500">เงื่อนไขชำระเงิน:</span>
              <span>{poData.terms.payment}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">กำหนดส่งมอบ:</span>
              <span>{poData.terms.delivery}</span>
            </div>
          </div>
        </div>

        {/* 3. Items Table */}
        <div className="mb-6">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#003B71] text-white text-xs uppercase">
                <th className="border border-gray-600 py-2 px-2 w-12 text-center print:bg-[#003B71] print:text-white">
                  ลำดับ
                </th>
                <th className="border border-gray-600 py-2 px-4 text-left print:bg-[#003B71] print:text-white">
                  รายการ
                </th>
                <th className="border border-gray-600 py-2 px-2 w-20 text-center print:bg-[#003B71] print:text-white">
                  จำนวน
                </th>
                <th className="border border-gray-600 py-2 px-2 w-20 text-center print:bg-[#003B71] print:text-white">
                  หน่วย
                </th>
                <th className="border border-gray-600 py-2 px-2 w-24 text-right print:bg-[#003B71] print:text-white">
                  ราคา/หน่วย
                </th>
                <th className="border border-gray-600 py-2 px-2 w-28 text-right print:bg-[#003B71] print:text-white">
                  จำนวนเงิน
                </th>
              </tr>
            </thead>
            <tbody>
              {poData.items.map((item, index) => (
                <tr key={item.id} className="even:bg-gray-50">
                  <td className="border border-gray-300 py-2 px-2 text-center">
                    {index + 1}
                  </td>
                  <td className="border border-gray-300 py-2 px-4">
                    {item.name}
                  </td>
                  <td className="border border-gray-300 py-2 px-2 text-center">
                    {item.qty}
                  </td>
                  <td className="border border-gray-300 py-2 px-2 text-center">
                    {item.unit}
                  </td>
                  <td className="border border-gray-300 py-2 px-2 text-right">
                    {item.price.toLocaleString()}
                  </td>
                  <td className="border border-gray-300 py-2 px-2 text-right">
                    {(item.qty * item.price).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 4. Summary Section */}
        <div className="flex gap-6 mb-8">
          <div className="flex-1 space-y-4">
            <div className="bg-gray-100 p-3 rounded border border-gray-300">
              <p className="text-xs text-gray-500 mb-1">จำนวนเงินตัวอักษร</p>
              <p className="font-bold text-gray-800">
                ({getThaiBahtText(calculatedGrandTotal)})
              </p>
            </div>
          </div>
          <div className="w-64">
            <div className="flex justify-between py-1 border-b border-gray-300">
              <span className="font-semibold text-gray-600">รวมเป็นเงิน</span>
              <span className="font-bold">
                {subtotal.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-300">
              <span className="font-semibold text-gray-600">
                ภาษีมูลค่าเพิ่ม 7%
              </span>
              <span className="font-bold text-red-600">
                {calculatedVat.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex justify-between py-3 border-b-2 border-black mt-1 bg-gray-50 px-2">
              <span className="font-extrabold text-[#003B71]">
                จำนวนเงินสุทธิ
              </span>
              <span className="font-extrabold text-[#003B71]">
                {calculatedGrandTotal.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        </div>

        {/* 5. Signature Section */}
        <div className="mt-auto">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="pt-8 px-4">
              <div className="border-b border-dotted border-gray-400 mb-2 w-full h-8"></div>
              <p className="font-bold">
                (..................................................)
              </p>
              <p className="text-xs text-gray-500">ผู้ขาย</p>
              <p className="text-xs text-gray-500 mt-1">
                วันที่ ...../...../..........
              </p>
            </div>
            <div className="pt-8 px-4">
              <div className="border-b border-dotted border-gray-400 mb-2 w-full h-8"></div>
              <p className="font-bold">({poData.authorizedSigner})</p>
              <p className="text-xs text-gray-500">{poData.signerPosition}</p>
              <p className="text-xs text-gray-500 mt-1">
                วันที่ ...../...../..........
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 0mm;
        }

        @media print {
          html,
          body {
            width: 210mm;
            height: 297mm;
            margin: 0;
            padding: 0;
          }

          body * {
            visibility: hidden;
          }

          #printable-paper,
          #printable-paper * {
            visibility: visible;
          }

          #printable-paper {
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm;
            height: 297mm;
            padding: 20mm;
            margin: 0;
            box-sizing: border-box;
          }

          * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}
