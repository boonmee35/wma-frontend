export const mockRefPOs = [
    {
        id: "PO-68-015",
        poDate: "2024-11-20",
        projectName: "ซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
        supplierName: "บริษัท คอมพิวเตอร์ โซลูชั่น จำกัด (มหาชน)",
        amount: 2750000,
        fineRate: 0.1,
        warrantyYears: 3,
    },
    {
        id: "PO-68-016",
        poDate: "2024-11-22",
        projectName: "จ้างเหมาบริการทำความสะอาด ประจำปี 2568",
        supplierName: "บริษัท คลีนนิ่ง เซอร์วิส จำกัด",
        amount: 1150000,
        fineRate: 0.1,
        warrantyYears: 0,
    },
];

export interface Contract {
    contractNo: string;
    contractDate: string;
    poId: string;
    projectName: string;
    supplierName: string;
    contractAmount: number;
    startDate: string;
    endDate: string;
    fineRate: number;
    warrantyYears: number;
    guaranteeType: string;
    guaranteeNo: string;
    guaranteeAmount: number;
    guaranteeBank: string;
    installments: {
        desc: string;
        amount: number;
        dueDate: string;
    }[];
    employerSigner: string;
    employeeSigner: string;
}

export const mockContractData: Contract[] = [
    {
        contractNo: "CON-68-001",
        contractDate: "2024-11-25",
        poId: "PO-68-015",
        projectName: "ซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
        supplierName: "บริษัท คอมพิวเตอร์ โซลูชั่น จำกัด (มหาชน)",
        contractAmount: 2750000,
        startDate: "2024-12-01",
        endDate: "2025-01-30",
        fineRate: 0.1,
        warrantyYears: 3,
        guaranteeType: "bank_guarantee",
        guaranteeNo: "BG-KMA-24-11-0098",
        guaranteeAmount: 137500,
        guaranteeBank: "ธนาคารกรุงศรีอยุธยา สาขาเพลินจิต",
        installments: [
            { desc: "งวดที่ 1: ส่งมอบ Server ชุดที่ 1", amount: 1375000, dueDate: "2024-12-30" },
            { desc: "งวดที่ 2: ส่งมอบ Server ชุดที่ 2 และติดตั้งแล้วเสร็จ", amount: 1375000, dueDate: "2025-01-30" },
        ],
        employerSigner: "นายอนุกูล แหลมปัญญา",
        employeeSigner: "กรรมการผู้จัดการ (ตามหนังสือรับรอง)",
    },

    // ✅ รายการใหม่: บริษัท ออฟฟิศซัพพลาย แอนด์ เซอร์วิส จำกัด
    {
        contractNo: "CON-68-002",
        contractDate: "2024-11-29",
        poId: "PO-68-016",
        projectName: "ขออนุมัติจัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1",
        supplierName: "บริษัท ออฟฟิศซัพพลาย แอนด์ เซอร์วิส จำกัด",
        contractAmount: 1150000,
        startDate: "2024-12-05",
        endDate: "2025-01-04",
        fineRate: 0.1,
        warrantyYears: 1,
        guaranteeType: "bank_guarantee",
        guaranteeNo: "BG-KMA-24-11-0105",
        guaranteeAmount: 57500, // 5%
        guaranteeBank: "ธนาคารกรุงไทย สาขาถนนงามวงศ์วาน",
        installments: [
            { desc: "งวดเดียว: ส่งมอบวัสดุสำนักงานครบถ้วน", amount: 1150000, dueDate: "2024-12-30" },
        ],
        employerSigner: "นายอนุกูล แหลมปัญญา",
        employeeSigner: "กรรมการผู้จัดการ (ตามหนังสือรับรอง)",
    }
];

export const getContractById = (id: string): Contract | undefined => {
    return mockContractData.find((c) => c.contractNo === id);
};