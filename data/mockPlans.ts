export interface ProcurementPlan {
  id: string;
  fiscalYear: string;
  prRef: string;
  budgetRef: string;
  projectName: string;
  amount: number;
  method: "e-Bidding" | "spec";
  status: "Draft" | "In Progress" | "Completed";
  planData: Record<string, boolean>;
  actualData: Record<string, boolean>;
  disbursementData: Record<string, number>;
}

export const mockPlans: ProcurementPlan[] = [
  {
    id: "PLAN-2568-001",
    fiscalYear: "2568",
    prRef: "PR-2568-001",
    budgetRef: "BUD-67-001",
    projectName: "จัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    amount: 2800000,
    method: "e-Bidding",
    status: "In Progress",
    planData: {
      "0-0": true, // ขั้นที่ 1 เดือน ต.ค.
      "1-0": true, // ขั้นที่ 2 เดือน ต.ค.
      "2-1": true, // ขั้นที่ 3 เดือน พ.ย.
      "3-1": true, // ขั้นที่ 4 เดือน พ.ย.
      "4-2": true, // ขั้นที่ 5 เดือน ธ.ค.
      "5-2": true, // ขั้นที่ 6 เดือน ธ.ค.
      "6-3": true, // ขั้นที่ 7 เดือน ม.ค.
      "7-3": true, // ขั้นที่ 8 เดือน ม.ค.
      "10-5": true, // ขั้นที่ 11 (เบิกจ่าย) เดือน มี.ค.
    },
    actualData: {
      "0-0": true, // ขั้นที่ 1 เสร็จ ต.ค.
      "1-0": true, // ขั้นที่ 2 เสร็จ ต.ค.
      "2-1": true, // ขั้นที่ 3 เสร็จ พ.ย.
      "3-2": true, // ขั้นที่ 4 เสร็จ ธ.ค. (ช้ากว่าแผน)
    },
    disbursementData: {
      "10-5": 2800000, // เบิกจ่ายเดือน มี.ค. เต็มจำนวน
    },
  },
  {
    id: "PLAN-2568-002",
    fiscalYear: "2568",
    prRef: "PR-2568-002",
    budgetRef: "BUD-67-002",
    projectName: "จัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1",
    amount: 120000,
    method: "spec",
    status: "Completed",
    planData: {
      "0-0": true,
      "6-0": true,
      "10-0": true,
    },
    actualData: {
      "0-0": true,
      "6-0": true,
      "10-0": true,
    },
    disbursementData: {
      "10-0": 115000,
    },
  },
  {
    id: "PLAN-2568-003",
    fiscalYear: "2568",
    prRef: "PR-2568-003",
    budgetRef: "BUD-67-003",
    projectName: "จัดจ้างทำความสะอาดอาคารสำนักงานใหญ่",
    amount: 350000,
    method: "e-Bidding",
    status: "Draft",
    planData: {
      "0-1": true,
      "1-1": true,
      "2-2": true,
    },
    actualData: {},
    disbursementData: {},
  },
];

export const getPlanById = (id: string) => mockPlans.find((p) => p.id === id);