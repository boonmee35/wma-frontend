type Bidder = {
  name: string;
  offeredPrice: number;
  technicalResult: "pass" | "fail";
  status: "pending" | "winner" | "loser";
  reason?: string;
};

type CommitteeMember = {
  name: string;
  position: string;
};

export type Consideration = {
  id: string; // CON-68-001
  announcementId: string;
  considerationDate: string; // YYYY-MM-DD

  // Project Info
  projectName: string;
  method: string;
  budget: number;
  medianPrice: number;

  // Bidders & Result
  bidders: Bidder[];
  winnerName: string;
  winningPrice: number;
  reason: string;

  // Committee
  committeeMembers: CommitteeMember[];
  status: "pending" | "approved" | "rejected";
};

export const mockConsiderations: Consideration[] = [
  {
    id: "CON-68-001",
    announcementId: "ANN-68-015",
    considerationDate: "2024-11-28",
    projectName: "จัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    method: "วิธีประกวดราคาอิเล็กทรอนิกส์ (e-bidding)",
    budget: 2800000,
    medianPrice: 2800000,
    bidders: [
      { name: "บริษัท เทคโซลูชั่นส์ จำกัด", offeredPrice: 2750000, technicalResult: "pass", status: "winner", reason: "เสนอราคาต่ำสุดและคุณสมบัติครบถ้วน" },
      { name: "หจก. ไอทีอินฟรา", offeredPrice: 2780000, technicalResult: "pass", status: "loser", reason: "เสนอราคาสูงกว่าผู้ชนะ" },
    ],
    winnerName: "บริษัท เทคโซลูชั่นส์ จำกัด",
    winningPrice: 2750000,
    reason: "เป็นผู้มีคุณสมบัติถูกต้องครบถ้วน และเสนอราคาต่ำสุด ภายในวงเงินงบประมาณ",
    committeeMembers: [
      { name: "นายวิชัย ชัยชนะ", position: "ประธานกรรมการตรวจรับพัสดุ" },
      { name: "นางสาวสมศรี มีสุข", position: "นักวิชาการพัสดุ" },
      { name: "นายสมศักดิ์ สามารถ", position: "เจ้าหน้าที่บริหารงานทั่วไป" },
    ],
    status: "approved",
  },
  {
    id: "CON-68-002",
    announcementId: "ANN-68-016",
    considerationDate: "2024-11-29",
    projectName: "จัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1/2568",
    method: "วิธีประกวดราคาอิเล็กทรอนิกส์ (e-bidding)",
    budget: 1200000,
    medianPrice: 1180000,
    bidders: [
      { name: "บริษัท ออฟฟิศซัพพลาย แอนด์ เซอร์วิส จำกัด", offeredPrice: 1150000, technicalResult: "pass", status: "winner", reason: "เสนอราคาต่ำสุดและคุณสมบัติครบถ้วน" },
      { name: "หจก. เครื่องเขียนโปรเฟสชั่นแนล", offeredPrice: 1175000, technicalResult: "pass", status: "loser", reason: "เสนอราคาสูงกว่าผู้ชนะ" },
      { name: "บริษัท สยามออฟฟิศสโตร์ จำกัด", offeredPrice: 0, technicalResult: "fail", status: "loser", reason: "ไม่ผ่านคุณสมบัติทางเทคนิค (ไม่ยื่นราคา)" },
    ],
    winnerName: "บริษัท ออฟฟิศซัพพลาย แอนด์ เซอร์วิส จำกัด",
    winningPrice: 1150000,
    reason: "เป็นผู้มีคุณสมบัติถูกต้องครบถ้วน และเสนอราคาต่ำสุด",
    committeeMembers: [
      { name: "นายเก่งกาจ กล้าหาญ", position: "ประธานกรรมการ" },
      { name: "นางสาวงามตา ตาสวย", position: "กรรมการ" },
    ],
    status: "pending",
  }
];

export const getConsiderationById = (id: string) => {
  return mockConsiderations.find((con) => con.id === id);
};