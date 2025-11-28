export const mockBudget = [
    {
        id: "1", // สมมติว่ามี ID
        year: "2568",
        type: "งบดำเนินงาน",
        typeCode: "OPEX", // Code สำหรับ Select
        name: "ค่าวัสดุสำนักงาน",
        projectCode: "BUD-68-001",
        amount: 500000,
        balance: 120000,
        department: "ฝ่ายจัดซื้อ",
        startDate: "2023-10-01",
        endDate: "2024-09-30",
        description: "งบสำหรับซื้อวัสดุสิ้นเปลืองภายในสำนักงาน"
    },
    {
        id: "2",
        year: "2568",
        type: "งบลงทุน",
        typeCode: "CAPEX",
        name: "ค่าครุภัณฑ์คอมพิวเตอร์",
        projectCode: "BUD-68-002",
        amount: 2800000,
        balance: 2800000,
        department: "ฝ่ายเทคโนโลยีสารสนเทศ",
        startDate: "2023-10-01",
        endDate: "2024-09-30",
        description: "จัดซื้อคอมพิวเตอร์ทดแทนของเดิม 20 เครื่อง"
    },
    {
        id: "3",
        year: "2568",
        type: "งบรายจ่ายอื่น",
        typeCode: "OTHER",
        name: "ค่าจ้างเหมาบริการ",
        projectCode: "BUD-68-003",
        amount: 800000,
        balance: 400000,
        department: "ฝ่ายเลขาธิการ",
        startDate: "2023-10-01",
        endDate: "2024-09-30",
        description: "จ้างพนักงานทำความสะอาดและรปภ."
    },
];