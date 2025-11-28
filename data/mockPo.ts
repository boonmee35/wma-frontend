export interface PurchaseOrderItem {
  id: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
}

export interface PurchaseOrder {
  poNo: string;
  poDate: string;
  refConsiderationId: string; // Changed from refPR
  refPrId?: string; // เพิ่มฟิลด์สำหรับอ้างอิง PR
  projectName: string;
  vendor: {
    name: string;
    address: string;
    taxId: string;
  };
  items: PurchaseOrderItem[];
  terms: {
    payment: string;
    delivery: string;
  };
  deliveryPlace: string;
  authorizedSigner: string;
  signerPosition: string;
  subtotal: number;
  vat: number;
  grandTotal: number;
}

export const mockPoData: PurchaseOrder[] = [
  {
    poNo: "PO-68-12-001",
    poDate: "2024-11-30",
    refConsiderationId: "CON-68-015",
    refPrId: "PR-2568-001", // อ้างอิง PR สำหรับโครงการ Server
    projectName: "ซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    vendor: {
      name: "บริษัท คอมพิวเตอร์ โซลูชั่น จำกัด (มหาชน)",
      address: "123 อาคารไอที ชั้น 5 ถ.รัชดาภิเษก ดินแดง กทม.",
      taxId: "0105551234567",
    },
    items: [
      {
        id: "ITEM-001",
        name: "เครื่องคอมพิวเตอร์แม่ข่าย (Server)",
        qty: 2,
        unit: "เครื่อง",
        price: 1375000
      }
    ],
    terms: {
      payment: "เครดิต 30 วัน",
      delivery: "30/12/2567",
    },
    deliveryPlace: "องค์การจัดการน้ำเสีย (สำนักงานใหญ่) คลังพัสดุ",
    authorizedSigner: "นายอนุกูล แหลมปัญญา",
    signerPosition: "ผู้อำนวยการกองพัสดุและบริการ",
    subtotal: 2750000,
    vat: 192500, // 7%
    grandTotal: 2942500,
  },
  {
    poNo: "PO-68-12-002",
    poDate: "2024-12-01",
    refConsiderationId: "CON-68-016",
    refPrId: "PR-2568-002", // อ้างอิง PR สำหรับโครงการวัสดุสำนักงาน
    projectName: "ขออนุมัติจัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1",
    vendor: {
      name: "บริษัท ออฟฟิศซัพพลาย แอนด์ เซอร์วิส จำกัด",
      address: "99 หมู่ 1 ต.บางเขน อ.เมือง จ.นนทบุรี",
      taxId: "0125559876543",
    },
    items: [
      {
        id: "ITEM-002",
        name: "เสนอราคาที่ชนะการประกวด",
        qty: 1,
        unit: "งาน",
        price: 1150000
      }
    ],
    terms: {
      payment: "เครดิต 30 วัน",
      delivery: "05/01/2568",
    },
    deliveryPlace: "องค์การจัดการน้ำเสีย (สำนักงานใหญ่) คลังพัสดุ",
    authorizedSigner: "นายอนุกูล แหลมปัญญา",
    signerPosition: "ผู้อำนวยการกองพัสดุและบริการ",
    subtotal: 1150000,
    vat: 80500, // 7%
    grandTotal: 1230500,
  }
];

export const getPoById = (id: string): PurchaseOrder | undefined => {
  return mockPoData.find((po) => po.poNo === id);
};