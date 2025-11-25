export interface TorData {
  id: number;
  projectId: string;
  status: "Draft" | "Approved" | "Cancelled";

  // TOR Details
  background: string;
  objective: string;
  scopeOfWork: string;
  qualification: string;
  deliveryTime: string;
  warranty: string;

  // Median Price
  medianPriceTotal: number;
  medianPriceSource: string;
  medianPriceDate: string; // ISO Date

  // Attachments
  attachments: File[];
}

export const mockTors: TorData[] = [
  {
    id: 1,
    projectId: "1",
    status: "Approved",
    background: "เนื่องด้วยหน่วยงานมีความจำเป็นต้องจัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด เพื่อรองรับการดำเนินงาน...",
    objective: "1. เพื่อเพิ่มประสิทธิภาพการทำงาน\n2. เพื่อให้มีอุปกรณ์เพียงพอต่อการใช้งาน",
    scopeOfWork: "จัดหาและติดตั้งเครื่องคอมพิวเตอร์แม่ข่าย (Server) ตามคุณลักษณะเฉพาะที่กำหนด",
    qualification: "- เป็นนิติบุคคลผู้มีอาชีพขายพัสดุที่ประกวดราคา\n- ไม่เป็นผู้ที่ถูกระบุชื่อไว้ในบัญชีรายชื่อผู้ทิ้งงาน",
    deliveryTime: "ภายใน 90 วัน นับถัดจากวันลงนามในสัญญา",
    warranty: "ไม่น้อยกว่า 3 ปี",
    medianPriceTotal: 2800000,
    medianPriceSource: "history",
    medianPriceDate: "2024-10-15",
    attachments: [],
  },
  {
    id: 2,
    projectId: "2",
    status: "Draft",
    background: "เพื่อจัดหาวัสดุสำนักงานสำหรับใช้งานในไตรมาสที่ 1 ปีงบประมาณ 2568",
    objective: "เพื่อให้การดำเนินงานของสำนักงานเป็นไปอย่างราบรื่น",
    scopeOfWork: "จัดซื้อวัสดุสำนักงานตามรายการแนบท้าย",
    qualification: "เป็นผู้มีอาชีพขายพัสดุที่ต้องการจัดซื้อ",
    deliveryTime: "ภายใน 15 วัน นับถัดจากวันได้รับใบสั่งซื้อ",
    warranty: "N/A",
    medianPriceTotal: 120000,
    medianPriceSource: "market",
    medianPriceDate: "2024-10-05",
    attachments: [],
  },
];

export const getTorById = (id: number) => {
  return mockTors.find((tor) => tor.id === id);
};