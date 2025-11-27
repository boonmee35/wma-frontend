export type TOR = {
  id: string;
  projectId: string;
  subject: string; // เพิ่ม field นี้
  budgetAmount: number;
  method: string;
  background: string;
  objective: string;
  scopeOfWork: string;
  qualification: string;
  deliveryTime: string;
  warranty: string;
  medianPriceMin: number;
  medianPriceMax: number;
  medianPriceTotal: number;
  medianPriceDate: string;
  medianPriceSource: string;
  attachments: any[];
  status: "draft" | "approved" | "rejected";
};

export const mockTors: TOR[] = [
  {
    id: "TOR-68-002",
    projectId: "1",
    subject: "จัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    budgetAmount: 2800000,
    method: "e-Bidding",
    background:
      "เพื่อทดแทนเครื่องเดิมที่เสื่อมสภาพและมีอายุการใช้งานเกิน 5 ปี",
    objective: "1. เพื่อเพิ่มประสิทธิภาพการทำงานของระบบสารสนเทศ",
    scopeOfWork:
      "จัดหาเครื่องคอมพิวเตอร์แม่ข่าย (Server) รุ่นใหม่ล่าสุด จำนวน 2 ชุด พร้อมติดตั้ง",
    qualification: "เป็นนิติบุคคลและมีผลงานการติดตั้ง Server มาแล้วไม่ต่ำกว่า 3 โครงการ",
    deliveryTime: "ภายใน 90 วัน",
    warranty: "3 ปี On-site service",
    medianPriceMin: 2750000,
    medianPriceMax: 2850000,
    medianPriceTotal: 2800000,
    medianPriceDate: "2024-10-15",
    medianPriceSource: "market",
    attachments: [],
    status: "approved",
  },
  {
    id: "TOR-68-003",
    projectId: "2",
    subject: "จัดซื้อวัสดุสำนักงาน ประจำไตรมาส 1/2568",
    budgetAmount: 450000,
    method: "เฉพาะเจาะจง",
    background: "เพื่อใช้ในการดำเนินงานประจำวันของฝ่ายต่างๆ ในองค์กร",
    objective: "เพื่อให้มีวัสดุสำนักงานเพียงพอต่อการใช้งาน",
    scopeOfWork: "จัดซื้อกระดาษ A4 จำนวน 500 รีม และหมึกพิมพ์ 50 ตลับ",
    qualification: "เป็นผู้จำหน่ายวัสดุสำนักงานที่จดทะเบียนถูกต้อง",
    deliveryTime: "ภายใน 30 วัน",
    warranty: "N/A",
    medianPriceMin: 430000,
    medianPriceMax: 445000,
    medianPriceTotal: 440000,
    medianPriceDate: "2024-10-20",
    medianPriceSource: "history",
    attachments: [],
    status: "draft",
  },
];

export const getTorById = (id: string): TOR | undefined => {
  return mockTors.find((tor) => tor.id === id);
};

export const addTor = (tor: Omit<TOR, "id" | "status">): TOR => {
  const newTor: TOR = {
    id: `TOR-${String(mockTors.length + 1).padStart(3, "0")}`,
    ...tor,
    status: "draft",
  };
  mockTors.unshift(newTor);
  return newTor;
};