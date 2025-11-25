export type PRItem = {
  itemId: string;
  code: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
};

export type PurchaseRequisition = {
  id: string; // PR-2567-10-001
  torId: string; // TOR-68-001
  subject: string;
  department: string;
  useDate: string; // YYYY-MM-DD
  budget: number;
  standardPrice: number;
  totalAmount: number; // Add this for list page
  reason: string;
  method: "specific" | "bidding" | "market" | "selection";
  methodReason: string;
  criteria: "price" | "performance";
  items: PRItem[];
  committeeType: string;
  attachments: any[];
  status: "draft" | "pending" | "approved" | "rejected"; // Add this for list page
};

export const mockPrs: PurchaseRequisition[] = [
  {
    id: "PR-2568-002",
    torId: "TOR-68-003", // อ้างอิง TOR ซื้อวัสดุ
    subject: "ขออนุมัติจัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1",
    department: "ฝ่ายบริหารทั่วไป",
    useDate: "2025-01-10",
    budget: 45000,
    standardPrice: 44500,
    totalAmount: 44400,
    reason: "เพื่อใช้ในการดำเนินงานประจำวันของฝ่ายบริหารทั่วไป",
    method: "specific",
    methodReason: "เนื่องจากวงเงินไม่เกิน 500,000 บาท",
    criteria: "price",
    items: [
      {
        itemId: "ITEM-001",
        code: "MAT-001",
        name: "กระดาษ A4 80 แกรม Double A",
        qty: 370,
        unit: "รีม",
        price: 120,
      },
    ],
    committeeType: "1",
    attachments: [],
    status: "pending",
  },
  {
    id: "PR-2568-003",
    torId: "TOR-68-002", // อ้างอิง TOR ซื้อ Server
    subject: "ขออนุมัติจัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    department: "ฝ่ายเทคโนโลยีสารสนเทศ",
    useDate: "2025-03-01",
    budget: 2800000,
    standardPrice: 2800000,
    totalAmount: 2780000,
    reason: "เพื่อทดแทนเครื่องเดิมที่เสื่อมสภาพและมีอายุการใช้งานเกิน 5 ปี",
    method: "bidding",
    methodReason: "เนื่องจากเป็นครุภัณฑ์ที่มีวงเงินเกิน 500,000 บาท",
    criteria: "price",
    items: [
      {
        itemId: "ITEM-SRV-002",
        code: "EQU-201",
        name: "HPE ProLiant DL380 Gen11",
        qty: 2,
        unit: "เครื่อง",
        price: 1390000,
      },
    ],
    committeeType: "2",
    attachments: [],
    status: "draft",
  },
];

export const getPrById = (id: string) => {
  return mockPrs.find((pr) => pr.id === id);
};