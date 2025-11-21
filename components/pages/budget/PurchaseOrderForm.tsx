"use client";
import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import { 
  Save, Printer, Mail, FileInput, Calculator, 
  Calendar, Search, User, Truck, CreditCard, CheckCircle 
} from "lucide-react";
import Link from "next/link";

export default function PurchaseOrderForm() {
  // --- Mock Data ---
  const [isImportFromPR, setIsImportFromPR] = useState(false);
  
  const [items, setItems] = useState([
    { id: 1, code: "MAT-001", name: "กระดาษ A4 80 แกรม", qty: 50, unit: "รีม", price: 120, discount: 0, total: 6000 },
    { id: 2, code: "MAT-005", name: "ปากกาลูกลื่น สีน้ำเงิน", qty: 100, unit: "ด้าม", price: 5, discount: 0, total: 500 },
  ]);

  // คำนวณยอดเงิน
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const vat = subtotal * 0.07;
  const grandTotal = subtotal + vat;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      <PageContentLayout
        title="จัดทำใบสั่งซื้อ/สั่งจ้าง (Purchase Order)"
        actions={
          <>
            <ActionButton variant="ghost" icon={<Printer size={18} />}>
              <Link href={`bill`}>พิมพ์ใบสั่งซื้อ</Link>
            </ActionButton>
            <ActionButton variant="secondary" icon={<Mail size={18} />}>
              ส่งอีเมลหาผู้ขาย
            </ActionButton>
            <ActionButton variant="primary" icon={<Save size={18} />}>
              ลงนามและอนุมัติ
            </ActionButton>
          </>
        }
      >
        <div className="max-w-6xl mx-auto space-y-8">

          {/* --- 1. Header & Reference (TOR 8.4.4.1, 8.4.4.2) --- */}
          <div className="flex flex-col md:flex-row justify-between items-start bg-white p-6 rounded-xl border border-gray-200 shadow-sm gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold text-[#003B71]">PO-2567-11-089</h3>
                <span className="px-3 py-1 rounded-full bg-blue-100 text-[#003B71] text-xs font-semibold border border-blue-200">
                  สถานะ: รออนุมัติ (Pending)
                </span>
              </div>
              <p className="text-sm text-gray-500">วันที่เอกสาร: 20 พ.ย. 2567</p>
            </div>

            {/* ปุ่มเลือกโหมดการสร้าง (จาก PR หรือ สร้างเอง) */}
            <div className="flex flex-col items-end gap-2">
              <p className="text-sm text-gray-600 mb-1">อ้างอิงใบขอซื้อ (PR Reference):</p>
              <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-lg border">
                <button 
                  onClick={() => setIsImportFromPR(true)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-all ${isImportFromPR ? 'bg-[#003B71] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}
                >
                  ดึงจาก PR
                </button>
                <button 
                  onClick={() => setIsImportFromPR(false)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-all ${!isImportFromPR ? 'bg-[#003B71] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}
                >
                  ไม่ระบุ (สร้างเอง)
                </button>
              </div>
              
              {isImportFromPR && (
                <div className="flex gap-2 mt-2 animate-fade-in-down">
                  <input type="text" value="PR-2567-10-001" className="text-sm border rounded px-2 py-1 w-40 bg-gray-100" readOnly />
                  <button className="text-blue-600 text-xs hover:underline">ดูรายละเอียด</button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* --- 2. ข้อมูลผู้ขาย (Vendor Info) --- */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full">
                <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-3 mb-4">
                  <User size={20}/> ข้อมูลผู้ขาย (Vendor)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1 text-gray-700">ชื่อผู้ขาย / บริษัท</label>
                    <div className="flex gap-2">
                      <input type="text" className="flex-1 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003B71]" placeholder="ค้นหาผู้ขาย..." defaultValue="บริษัท ออฟฟิศซัพพลาย จำกัด" />
                      <button className="p-2.5 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200"><Search size={18}/></button>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1 text-gray-700">ที่อยู่</label>
                    <textarea rows={2} className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-600 text-sm" defaultValue="123 ถ.วิภาวดีรังสิต แขวงจอมพล เขตจตุจักร กทม. 10900" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">เลขประจำตัวผู้เสียภาษี</label>
                    <input type="text" className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-600" defaultValue="0105551234567" readOnly />
                  </div>
                   <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">ผู้ติดต่อ / โทรศัพท์</label>
                    <input type="text" className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-600" defaultValue="คุณสมหมาย (081-234-5678)" readOnly />
                  </div>
                </div>
              </div>
            </div>

            {/* --- 3. เงื่อนไขการสั่งซื้อ (Terms) (TOR 8.4.4.3) --- */}
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full">
                 <h4 className="text-lg font-bold text-[#003B71] flex items-center gap-2 border-b pb-3 mb-4">
                  <CreditCard size={20}/> เงื่อนไข (Terms)
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">เงื่อนไขการชำระเงิน (Payment Term)</label>
                    <select className="w-full p-2.5 border border-gray-300 rounded-lg bg-white">
                      <option>เครดิต 30 วัน</option>
                      <option>เครดิต 60 วัน</option>
                      <option>เงินสด</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">กำหนดส่งมอบภายใน (วัน)</label>
                    <div className="flex items-center gap-2">
                      <input type="number" className="w-24 p-2.5 border border-gray-300 rounded-lg text-center" defaultValue="7" />
                      <span className="text-sm text-gray-500">วัน (นับถัดจากวันได้รับใบสั่งซื้อ)</span>
                    </div>
                  </div>
                   <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">วันที่ครบกำหนดส่งมอบ</label>
                     <div className="relative">
                        <input type="date" className="w-full p-2.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 font-medium" defaultValue="2024-11-27" />
                        <Truck size={16} className="absolute right-3 top-3 text-blue-400"/>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- 4. รายการสั่งซื้อ (Items) --- */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
               <h4 className="font-bold text-[#003B71] flex items-center gap-2">รายการสินค้า/บริการ</h4>
               <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                 <Calculator size={14}/> คำนวณภาษีใหม่
               </button>
            </div>
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-600 font-semibold">
                <tr>
                  <th className="px-6 py-3 w-16 text-center">#</th>
                  <th className="px-6 py-3">รหัสสินค้า / รายละเอียด</th>
                  <th className="px-6 py-3 text-center w-24">จำนวน</th>
                  <th className="px-6 py-3 text-center w-20">หน่วย</th>
                  <th className="px-6 py-3 text-right w-32">ราคา/หน่วย</th>
                  <th className="px-6 py-3 text-right w-24">ส่วนลด</th>
                  <th className="px-6 py-3 text-right w-32">จำนวนเงิน</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((item, index) => (
                  <tr key={item.id} className="hover:bg-blue-50/30">
                    <td className="px-6 py-4 text-center text-gray-500">{index + 1}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500 font-mono">{item.code}</p>
                    </td>
                    <td className="px-6 py-4 text-center">{item.qty}</td>
                    <td className="px-6 py-4 text-center text-gray-500">{item.unit}</td>
                    <td className="px-6 py-4 text-right">{item.price.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right text-red-500">{item.discount > 0 ? `-${item.discount}` : '-'}</td>
                    <td className="px-6 py-4 text-right font-bold text-gray-800">{item.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              {/* Footer Summary */}
              <tfoot className="bg-gray-50">
                 <tr>
                   <td colSpan={5} className="px-6 py-2 text-right font-medium text-gray-600">รวมเงิน (Subtotal)</td>
                   <td colSpan={2} className="px-6 py-2 text-right font-bold">{subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                 </tr>
                 <tr>
                   <td colSpan={5} className="px-6 py-2 text-right font-medium text-gray-600">ภาษีมูลค่าเพิ่ม 7% (VAT)</td>
                   <td colSpan={2} className="px-6 py-2 text-right font-bold text-red-600">{vat.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                 </tr>
                 <tr className="bg-blue-50 border-t border-blue-100">
                   <td colSpan={5} className="px-6 py-4 text-right font-bold text-[#003B71] text-lg">จำนวนเงินสุทธิ (Grand Total)</td>
                   <td colSpan={2} className="px-6 py-4 text-right font-extrabold text-[#003B71] text-lg">{grandTotal.toLocaleString(undefined, {minimumFractionDigits: 2})} บาท</td>
                 </tr>
              </tfoot>
            </table>
          </div>

          {/* --- 5. ส่วนลงนาม (Signature) (TOR 8.4.4.5) --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ผู้จัดทำ */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col items-center text-center space-y-4">
               <p className="text-sm font-semibold text-gray-500">ผู้จัดทำเอกสาร</p>
               <div className="w-full h-24 bg-gray-50 rounded border border-dashed border-gray-300 flex items-center justify-center">
                 <span className="text-gray-400 text-sm">ลายเซ็นเจ้าหน้าที่พัสดุ</span>
               </div>
               <div>
                 <p className="font-medium">นายทดสอบ ระบบพัสดุ</p>
                 <p className="text-xs text-gray-500">20 พ.ย. 2567</p>
               </div>
            </div>

            {/* ผู้อนุมัติ (Authorize) */}
            <div className="bg-white p-6 rounded-xl border border-blue-200 shadow-sm flex flex-col items-center text-center space-y-4 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-[#003B71]"></div>
               <p className="text-sm font-semibold text-[#003B71]">ผู้อนุมัติสั่งซื้อ/สั่งจ้าง</p>
               <div className="w-full h-24 bg-white rounded border border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors group">
                 <CheckCircle className="text-gray-300 group-hover:text-[#003B71] mb-1 transition-colors" />
                 <span className="text-gray-400 text-sm group-hover:text-[#003B71]">คลิกเพื่อลงนาม (e-Signature)</span>
               </div>
               <div>
                 <p className="font-medium text-gray-400">......................................................</p>
                 <p className="text-xs text-gray-500 mt-1">ผู้อำนวยการกองพัสดุและบริการ</p>
               </div>
            </div>
          </div>

        </div>
      </PageContentLayout>
    </div>
  );
}