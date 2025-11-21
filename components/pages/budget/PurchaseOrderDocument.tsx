"use client";
import React, { useRef } from "react";
import { Printer } from "lucide-react";

// --- Utility: ฟังก์ชันแปลงตัวเลขเป็นบาทไทย (Mock สำหรับตัวอย่าง) ---
const getThaiBahtText = (amount: number) => {
  return "หกพันเก้าร้อยห้าสิบห้าบาทถ้วน";
};

export default function PurchaseOrderDocument() {
  // ข้อมูลสมมติ (Mock Data)
  const poData = {
    docNo: "PO-2567-11-089",
    date: "20 พฤศจิกายน 2567",
    refPR: "PR-2567-10-001",
    vendor: {
      name: "บริษัท ออฟฟิศซัพพลาย จำกัด (สำนักงานใหญ่)",
      address:
        "123/45 อาคารมั่นคง ชั้น 1 ถ.รัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพฯ 10400",
      taxId: "0105551234567",
      tel: "02-999-9999",
      attn: "คุณสมหมาย ขายดี",
    },
    items: [
      {
        id: 1,
        name: "กระดาษถ่ายเอกสาร A4 80 แกรม (Double A)",
        qty: 50,
        unit: "รีม",
        price: 120,
        amount: 6000,
      },
      {
        id: 2,
        name: "ปากกาลูกลื่น สีน้ำเงิน 0.5mm",
        qty: 100,
        unit: "ด้าม",
        price: 5,
        amount: 500,
      },
    ],
    subtotal: 6500,
    vat: 455,
    grandTotal: 6955,
    terms: {
      payment: "เครดิต 30 วัน",
      delivery: "ภายใน 7 วัน",
      deliveryPlace: "กองพัสดุและบริการ องค์การจัดการน้ำเสีย",
      fine: "ร้อยละ 0.10 ต่อวัน (ไม่ต่ำกว่าวันละ 100 บาท)",
    },
  };

  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center font-sans">
      {/* --- Toolbar (จะไม่แสดงตอน Print) --- */}
      <div className="w-full max-w-[210mm] flex justify-between items-center mb-6 print:hidden">
        <h2 className="text-lg font-bold text-gray-700">
          ตัวอย่างเอกสารก่อนพิมพ์
        </h2>
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-[#003B71] text-white rounded-lg shadow hover:bg-[#002a52] transition-colors"
          >
            <Printer size={18} /> สั่งพิมพ์เอกสาร
          </button>
        </div>
      </div>

      {/* --- A4 Paper Container --- */}
      {/* เพิ่ม id="printable-paper" เพื่อใช้อ้างอิงใน CSS */}
      <div
        id="printable-paper"
        ref={printRef}
        className="bg-white shadow-2xl print:shadow-none w-[210mm] min-h-[297mm] p-[20mm] text-black text-sm relative print:w-full print:absolute print:top-0 print:left-0"
      >
        {/* 1. Header */}
        <div className="flex justify-between items-start border-b-2 border-gray-800 pb-4 mb-6">
          <div className="flex items-start gap-4">
            {/* Logo Placeholder */}
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center border border-gray-300">
              <span className="text-xs font-bold text-gray-500">LOGO WMA</span>
            </div>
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
          {/* Left: Vendor */}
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
              <p>
                <strong>โทรศัพท์:</strong> {poData.vendor.tel}
              </p>
              <p>
                <strong>ผู้ติดต่อ:</strong> {poData.vendor.attn}
              </p>
            </div>
          </div>

          {/* Right: Document Details */}
          <div className="border rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">เลขที่เอกสาร (PO No.):</span>
              <span className="font-bold">{poData.docNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">วันที่ (Date):</span>
              <span>{poData.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">อ้างอิงใบขอซื้อ (Ref PR):</span>
              <span>{poData.refPR}</span>
            </div>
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
                <th className="border border-gray-600 py-2 px-2 w-12 text-center">
                  ลำดับ
                </th>
                <th className="border border-gray-600 py-2 px-4 text-left">
                  รายการ (Description)
                </th>
                <th className="border border-gray-600 py-2 px-2 w-20 text-center">
                  จำนวน
                </th>
                <th className="border border-gray-600 py-2 px-2 w-20 text-center">
                  หน่วย
                </th>
                <th className="border border-gray-600 py-2 px-2 w-24 text-right">
                  ราคา/หน่วย
                </th>
                <th className="border border-gray-600 py-2 px-2 w-28 text-right">
                  จำนวนเงิน
                </th>
              </tr>
            </thead>
            <tbody className="text-sm">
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
                    {item.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
              {/* Empty Rows filler */}
              {[...Array(5)].map((_, i) => (
                <tr key={`empty-${i}`}>
                  <td className="border border-gray-300 py-2 px-2 text-center">
                    &nbsp;
                  </td>
                  <td className="border border-gray-300 py-2 px-4"></td>
                  <td className="border border-gray-300 py-2 px-2 text-center"></td>
                  <td className="border border-gray-300 py-2 px-2 text-center"></td>
                  <td className="border border-gray-300 py-2 px-2 text-right"></td>
                  <td className="border border-gray-300 py-2 px-2 text-right"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 4. Summary Section */}
        <div className="flex gap-6 mb-8">
          {/* Left */}
          <div className="flex-1 space-y-4">
            <div className="bg-gray-100 p-3 rounded border border-gray-300">
              <p className="text-xs text-gray-500 mb-1">
                จำนวนเงินตัวอักษร (Baht Text)
              </p>
              <p className="font-bold text-gray-800">
                ({getThaiBahtText(poData.grandTotal)})
              </p>
            </div>
            <div className="text-xs text-gray-600 space-y-1">
              <p>
                <strong>สถานที่ส่งมอบ:</strong> {poData.terms.deliveryPlace}
              </p>
              <p>
                <strong>ค่าปรับ:</strong> {poData.terms.fine}
              </p>
              <p className="text-red-500 mt-2">
                *
                โปรดระบุเลขที่ใบสั่งซื้อข้างต้นในใบแจ้งหนี้/ใบกำกับภาษีทุกครั้ง
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="w-64">
            <div className="flex justify-between py-1 border-b border-gray-300">
              <span className="font-semibold text-gray-600">รวมเป็นเงิน</span>
              <span className="font-bold">
                {poData.subtotal.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-300">
              <span className="font-semibold text-gray-600">
                ภาษีมูลค่าเพิ่ม 7%
              </span>
              <span className="font-bold text-red-600">
                {poData.vat.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex justify-between py-3 border-b-2 border-black mt-1 bg-gray-50 px-2">
              <span className="font-extrabold text-[#003B71]">
                จำนวนเงินสุทธิ
              </span>
              <span className="font-extrabold text-[#003B71]">
                {poData.grandTotal.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        </div>

        {/* 5. Signature Section */}
        <div className="mt-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="pt-8 px-4">
              <div className="border-b border-dotted border-gray-400 mb-2 w-full h-8"></div>
              <p className="font-bold">(นายทดสอบ ระบบพัสดุ)</p>
              <p className="text-xs text-gray-500">เจ้าหน้าที่พัสดุ</p>
              <p className="text-xs text-gray-500 mt-1">
                วันที่ ...../...../..........
              </p>
              <p className="text-xs font-semibold mt-4 text-gray-400">
                ผู้จัดทำ (Prepared By)
              </p>
            </div>
            <div className="pt-8 px-4">
              <div className="border-b border-dotted border-gray-400 mb-2 w-full h-8"></div>
              <p className="font-bold">
                (..................................................)
              </p>
              <p className="text-xs text-gray-500">หัวหน้าเจ้าหน้าที่พัสดุ</p>
              <p className="text-xs text-gray-500 mt-1">
                วันที่ ...../...../..........
              </p>
              <p className="text-xs font-semibold mt-4 text-gray-400">
                ผู้ตรวจสอบ (Checked By)
              </p>
            </div>
            <div className="pt-8 px-4">
              <div className="border-b border-dotted border-gray-400 mb-2 w-full h-8"></div>
              <p className="font-bold">
                (..................................................)
              </p>
              <p className="text-xs text-gray-500">
                ผู้อำนวยการกองพัสดุและบริการ
              </p>
              <p className="text-xs text-gray-500 mt-1">
                วันที่ ...../...../..........
              </p>
              <p className="text-xs font-semibold mt-4 text-gray-400">
                ผู้อนุมัติ (Authorized By)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CSS แก้ไข Navbar ติดหน้าพิมพ์ */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }

          /* 1. ซ่อนทุกอย่างใน body */
          body * {
            visibility: hidden;
          }

          /* 2. แสดงเฉพาะส่วนที่เป็นกระดาษ (อ้างอิงจาก id) และลูกๆ ของมัน */
          #printable-paper,
          #printable-paper * {
            visibility: visible;
          }

          /* 3. จัดตำแหน่งกระดาษให้ชิดมุมซ้ายบนสุด เพื่อไม่ให้เหลือพื้นที่ว่างของ navbar */
          #printable-paper {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 22; /* ปรับ padding ตามต้องการ */
          }

          /* ซ่อน Nav, Header, Footer ของ Layout หลัก (เผื่อไว้) */
          nav,
          header,
          footer {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
