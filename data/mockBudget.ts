export const mockBudget = [
    {
        id: "1", // สมมติว่ามี ID
        year: "2567",
        type: "งบดำเนินงาน",
        typeCode: "OPEX", // Code สำหรับ Select
        name: "ค่าวัสดุสำนักงาน",
        projectCode: "BUD-67-001",
        amount: 500000,
        balance: 120000,
        department: "procurement",
        startDate: "2023-10-01",
        endDate: "2024-09-30",
        description: "งบสำหรับซื้อวัสดุสิ้นเปลืองภายในสำนักงาน"
    },
    {
        id: "2",
        year: "2567",
        type: "งบลงทุน",
        typeCode: "CAPEX",
        name: "ค่าครุภัณฑ์คอมพิวเตอร์",
        projectCode: "BUD-67-002",
        amount: 1500000,
        balance: 1500000,
        department: "it",
        startDate: "2023-10-01",
        endDate: "2024-09-30",
        description: "จัดซื้อคอมพิวเตอร์ทดแทนของเดิม 20 เครื่อง"
    },
    {
        id: "3",
        year: "2567",
        type: "งบรายจ่ายอื่น",
        typeCode: "OTHER",
        name: "ค่าจ้างเหมาบริการ",
        projectCode: "BUD-67-003",
        amount: 800000,
        balance: 400000,
        department: "secretary",
        startDate: "2023-10-01",
        endDate: "2024-09-30",
        description: "จ้างพนักงานทำความสะอาดและรปภ."
    },
];