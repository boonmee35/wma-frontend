export interface Project {
    id: number;
    planId: string;
    projectCode: string;
    projectName: string;
    fiscalYear: string;
    budgetAmount: number;
    method: string;
    status: "Planning" | "In Progress" | "Completed" | "Cancelled";
    contractNo: string;
    contractDate: string;
    contractAmount: number;
    supplierName: string;
    supplierTaxId: string;
    startDate: string;
    endDate: string;
    warrantyPeriod: string;
    projectManager: string;
    committee?: string;
}

export const mockAppoints: Project[] = [
    {
        id: 1,
        planId: "PLAN-2568-001",
        projectCode: "PROJ-2568-001",
        projectName: "จัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
        fiscalYear: "2568",
        budgetAmount: 2800000,
        method: "e-Bidding",
        status: "In Progress",
        contractNo: "PO-68-015",
        contractDate: "2024-11-20",
        contractAmount: 2750000,
        supplierName: "บริษัท คอมพิวเตอร์ โซลูชั่น จำกัด (มหาชน)",
        supplierTaxId: "0107555000111",
        startDate: "2024-12-01",
        endDate: "2025-03-31",
        warrantyPeriod: "3 ปี",
        projectManager: "นายสมศักดิ์ สามารถ",
        committee: "นายวิชัย ชัยชนะ",
    },
    {
        id: 2,
        planId: "PLAN-2568-002",
        projectCode: "PROJ-2568-002",
        projectName: "จัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1",
        fiscalYear: "2568",
        budgetAmount: 120000,
        method: "เฉพาะเจาะจง",
        status: "Completed",
        contractNo: "PO-68-004",
        contractDate: "2024-10-15",
        contractAmount: 115000,
        supplierName: "บริษัท เครื่องเขียนสยาม จำกัด",
        supplierTaxId: "0105558000222",
        startDate: "2024-10-16",
        endDate: "2024-11-15",
        warrantyPeriod: "N/A",
        projectManager: "นางสาวสมศรี มีสุข",
    },
];