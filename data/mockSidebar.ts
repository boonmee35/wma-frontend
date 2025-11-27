// 1. สร้าง Interface (ถ้าใช้ TypeScript) เพื่อกำหนด Type ให้เหมือน MockUser
export interface MockMenu {
    id: number;
    code: string;
    type: 'GROUP' | 'MENU';
    label: string;
    href: string | null;
    icon: string | null;
    seq: string;
    groupCode: string | null; // เอาไว้อ้างอิงว่าอยู่ภายใต้กลุ่มไหน (ถ้าเป็นเมนูย่อย)
    groupName: string | null; // ชื่อกลุ่มภาษาไทย (เพื่อความสะดวกในการแสดงผล)
}

// 2. ข้อมูล MockMenu แบบ Flat Array เหมือน MockUser
export const mockMenus: MockMenu[] = [
    // --- กลุ่ม G0: ตัวอย่าง components ---
    {
        id: 41,
        code: "G0",
        type: "GROUP",
        label: "ตัวอย่าง components",
        href: null,
        icon: "FaPuzzlePiece",
        seq: "00",
        groupCode: null,
        groupName: null
    },
    {
        id: 42,
        code: "BTN",
        type: "MENU",
        label: "ปุ่ม (Buttons)",
        href: "/component/btn",
        icon: null,
        seq: "001",
        groupCode: "G0",
        groupName: "ตัวอย่าง components"
    },
    {
        id: 43,
        code: "BTN",
        type: "MENU",
        label: "หน้า layouts (Layouts)",
        href: "/component/content",
        icon: null,
        seq: "001",
        groupCode: "G0",
        groupName: "ตัวอย่าง components"
    },

    // --- กลุ่ม G10: รายงาน ---
    {
        id: 1,
        code: "G10",
        type: "GROUP",
        label: "รายงาน",
        href: null,
        icon: "FaChartArea",
        seq: "01",
        groupCode: null,
        groupName: null
    },
    {
        id: 2,
        code: "DBPC",
        type: "MENU",
        label: "รายงานสรุปงบประมาณ",
        href: "/dashboard/procurement",
        icon: null,
        seq: "011",
        groupCode: "G10",
        groupName: "รายงาน"
    },
    {
        id: 3,
        code: "DBDOC",
        type: "MENU",
        label: "รายงานสถานะโครงการ",
        href: "/dashboard/project",
        icon: null,
        seq: "012",
        groupCode: "G10",
        groupName: "รายงาน"
    },
    {
        id: 4,
        code: "DBPL",
        type: "MENU",
        label: "รายงานสรุปการจ่าย",
        href: "/dashboard/plan",
        icon: null,
        seq: "013",
        groupCode: "G10",
        groupName: "รายงาน"
    },

    // --- กลุ่ม G1: ระบบการจัดซื้อจัดจ้าง ---
    {
        id: 5,
        code: "G1",
        type: "GROUP",
        label: "ระบบการจัดซื้อจัดจ้าง",
        href: null,
        icon: "FaFolder",
        seq: "1",
        groupCode: null,
        groupName: null
    },
    {
        id: 6,
        code: "PCMALL",
        type: "MENU",
        label: "หน้าหลัก",
        href: "/procurement/index",
        icon: null,
        seq: "101",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 7,
        code: "BG",
        type: "MENU",
        label: "จัดทำงบประมาณ",
        href: "/procurement/budget",
        icon: null,
        seq: "102",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 8,
        code: "PLAN",
        type: "MENU",
        label: "จัดทำแผนจัดซื้อจัดจ้าง",
        href: "/procurement/plan",
        icon: null,
        seq: "103",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 9,
        code: "PRJ",
        type: "MENU",
        label: "สร้างโครงการ",
        href: "/procurement/project",
        icon: null,
        seq: "104",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 10,
        code: "CMT",
        type: "MENU",
        label: "แต่งตั้งคณะกรรมการ",
        href: "/procurement/appoint",
        icon: null,
        seq: "105",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 11,
        code: "TOR",
        type: "MENU",
        label: "จัดทำร่างข้อกำหนดและขอบเขต (TOR)",
        href: "/procurement/tor",
        icon: null,
        seq: "106",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 12,
        code: "PR",
        type: "MENU",
        label: "บันทึกคำขอ (PR)",
        href: "/procurement/pr",
        icon: null,
        seq: "107",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 13,
        code: "MR",
        type: "MENU",
        label: "ประกาศเชิญชวน",
        href: "/procurement/announcement",
        icon: null,
        seq: "108",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 14,
        code: "CONSIDER",
        type: "MENU",
        label: "บันทึกผลการพิจารณา",
        href: "/procurement/consider",
        icon: null,
        seq: "109",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 15,
        code: "STDPRC",
        type: "MENU",
        label: "ใบสั่งซื้อ/สั่งจ้าง (PO)",
        href: "/procurement/po",
        icon: null,
        seq: "110",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },
    {
        id: 16,
        code: "STDPRC",
        type: "MENU",
        label: "บริหารสัญญาและตรวจรับ",
        href: "/procurement/contract",
        icon: null,
        seq: "110",
        groupCode: "G1",
        groupName: "ระบบการจัดซื้อจัดจ้าง"
    },

    // --- กลุ่ม G2: ระบบประกาศ ---
    {
        id: 15,
        code: "G2",
        type: "GROUP",
        label: "ระบบประกาศ",
        href: null,
        icon: "FaBullhorn",
        seq: "2",
        groupCode: null,
        groupName: null
    },
    {
        id: 16,
        code: "ACMALL",
        type: "MENU",
        label: "หน้าหลัก",
        href: "/announcement/index",
        icon: null,
        seq: "201",
        groupCode: "G2",
        groupName: "ระบบประกาศ"
    },
    {
        id: 17,
        code: "PCH",
        type: "MENU",
        label: "ประกาศจัดซื้อจัดจ้าง",
        href: "/announcement/purchase",
        icon: null,
        seq: "202",
        groupCode: "G2",
        groupName: "ระบบประกาศ"
    },
    {
        id: 18,
        code: "ATOR",
        type: "MENU",
        label: "ประกาศ TOR",
        href: "/announcement/tor",
        icon: null,
        seq: "203",
        groupCode: "G2",
        groupName: "ระบบประกาศ"
    },
    {
        id: 19,
        code: "WIN",
        type: "MENU",
        label: "ประกาศผู้ชนะ",
        href: "/announcement/winner",
        icon: null,
        seq: "204",
        groupCode: "G2",
        groupName: "ระบบประกาศ"
    },
    {
        id: 20,
        code: "CANCEL",
        type: "MENU",
        label: "ประกาศยกเลิก",
        href: "/announcement/cancel",
        icon: null,
        seq: "206",
        groupCode: "G2",
        groupName: "ระบบประกาศ"
    },

    // --- กลุ่ม G3: ระบบสัญญา ---
    {
        id: 21,
        code: "G3",
        type: "GROUP",
        label: "ระบบสัญญา",
        href: null,
        icon: "FaFileContract",
        seq: "3",
        groupCode: null,
        groupName: null
    },
    {
        id: 22,
        code: "CON",
        type: "MENU",
        label: "ร่างสัญญา",
        href: "/contract/draft",
        icon: null,
        seq: "301",
        groupCode: "G3",
        groupName: "ระบบสัญญา"
    },

    // --- กลุ่ม G4: ระบบติดตาม ---
    {
        id: 23,
        code: "G4",
        type: "GROUP",
        label: "ระบบติดตาม",
        href: null,
        icon: "FaMagnifyingGlassLocation",
        seq: "4",
        groupCode: null,
        groupName: null
    },
    {
        id: 24,
        code: "TR",
        type: "MENU",
        label: "ติดตามโครงการ",
        href: "/tracking",
        icon: null,
        seq: "401",
        groupCode: "G4",
        groupName: "ระบบติดตาม"
    },

    // --- กลุ่ม G5: ระบบบริหารจัดการคู่ค้า ---
    {
        id: 25,
        code: "G5",
        type: "GROUP",
        label: "ระบบบริหารจัดการคู่ค้า",
        href: null,
        icon: "FaUserShield",
        seq: "5",
        groupCode: null,
        groupName: null
    },
    {
        id: 26,
        code: "USR",
        type: "MENU",
        label: "ข้อมูลคู่ค้า",
        href: "/vendor",
        icon: null,
        seq: "501",
        groupCode: "G5",
        groupName: "ระบบบริหารจัดการคู่ค้า"
    },

    // --- กลุ่ม G6: ระบบบริหารจัดการผู้ใช้งาน ---
    {
        id: 27,
        code: "G6",
        type: "GROUP",
        label: "ระบบบริหารจัดการผู้ใช้งาน",
        href: null,
        icon: "FaUsers",
        seq: "6",
        groupCode: null,
        groupName: null
    },
    {
        id: 28,
        code: "US",
        type: "MENU",
        label: "ผู้ใช้งาน",
        href: "/admin/users",
        icon: null,
        seq: "601",
        groupCode: "G6",
        groupName: "ระบบบริหารจัดการผู้ใช้งาน"
    },
    {
        id: 29,
        code: "ROLE",
        type: "MENU",
        label: "สิทธิ์ผู้ใช้งาน",
        href: "/userManagement/permissions",
        icon: null,
        seq: "602",
        groupCode: "G6",
        groupName: "ระบบบริหารจัดการผู้ใช้งาน"
    },

    // --- กลุ่ม G7: สถิติ ---
    {
        id: 30,
        code: "G7",
        type: "GROUP",
        label: "สถิติ",
        href: null,
        icon: "FaChartBar",
        seq: "7",
        groupCode: null,
        groupName: null
    },
    {
        id: 31,
        code: "ST",
        type: "MENU",
        label: "สถิติ",
        href: "/statistics",
        icon: null,
        seq: "701",
        groupCode: "G7",
        groupName: "สถิติ"
    },

    // --- กลุ่ม G8: ประวัติการเข้าใช้งาน ---
    {
        id: 32,
        code: "G8",
        type: "GROUP",
        label: "ประวัติการเข้าใช้งาน",
        href: null,
        icon: "FaClock",
        seq: "8",
        groupCode: null,
        groupName: null
    },
    {
        id: 33,
        code: "HI",
        type: "MENU",
        label: "ประวัติการเข้าใช้งาน",
        href: "/history",
        icon: null,
        seq: "801",
        groupCode: "G8",
        groupName: "ประวัติการเข้าใช้งาน"
    },

    // --- กลุ่ม G9: ผู้ดูแลระบบ ---
    {
        id: 34,
        code: "G9",
        type: "GROUP",
        label: "ผู้ดูแลระบบ",
        href: null,
        icon: "FaUsers",
        seq: "9",
        groupCode: null,
        groupName: null
    },
    {
        id: 35,
        code: "APA",
        type: "MENU",
        label: "ตั้งค่ารหัสผ่าน",
        href: "/admin/password",
        icon: null,
        seq: "901",
        groupCode: "G9",
        groupName: "ผู้ดูแลระบบ"
    },
    {
        id: 36,
        code: "AMA",
        type: "MENU",
        label: "ข้อมูลหลัก",
        href: "/admin/masterdata",
        icon: null,
        seq: "902",
        groupCode: "G9",
        groupName: "ผู้ดูแลระบบ"
    },

    // --- กลุ่ม G11: คู่มือการใช้งาน ---
    {
        id: 37,
        code: "G11",
        type: "GROUP",
        label: "บันทึกคู่มือการใช้งานระบบ",
        href: null,
        icon: "FaFileContract",
        seq: "91",
        groupCode: null,
        groupName: null
    },
    {
        id: 38,
        code: "MPM",
        type: "MENU",
        label: "คู่มือการจัดทำแผน",
        href: "/api/download/manual-plan",
        icon: null,
        seq: "911",
        groupCode: "G11",
        groupName: "บันทึกคู่มือการใช้งานระบบ"
    },
    {
        id: 39,
        code: "MPTOR",
        type: "MENU",
        label: "คู่มือการจัดทำร่าง TOR",
        href: "/api/download/manual-tor",
        icon: null,
        seq: "912",
        groupCode: "G11",
        groupName: "บันทึกคู่มือการใช้งานระบบ"
    },
    {
        id: 40,
        code: "MPCT",
        type: "MENU",
        label: "คู่มือการจัดทำร่างสัญญา",
        href: "/api/download/manual-contract",
        icon: null,
        seq: "913",
        groupCode: "G11",
        groupName: "บันทึกคู่มือการใช้งานระบบ"
    },

    // --- กลุ่ม G13: ระบบบริหารสินทรัพย์ถาวร ---
    {
        id: 44,
        code: "G13",
        type: "GROUP",
        label: "ระบบบริหารสินทรัพย์ถาวร",
        href: null,
        icon: "FaBuilding",
        seq: "99",
        groupCode: null,
        groupName: null
    },
    {
        id: 45,
        code: "ASALL",
        type: "MENU",
        label: "หน้าหลัก",
        href: "/asset/index",
        icon: null,
        seq: "991",
        groupCode: "G13",
        groupName: "ระบบบริหารสินทรัพย์ถาวร"
    },
    {
        id: 46,
        code: "ASSET",
        type: "MENU",
        label: "ข้อมูลสินทรัพย์",
        href: "/asset/asset",
        icon: null,
        seq: "992",
        groupCode: "G13",
        groupName: "ระบบบริหารสินทรัพย์ถาวร"
    },
    {
        id: 47,
        code: "ASTRANS",
        type: "MENU",
        label: "โอนย้ายสินทรัพย์",
        href: "/asset/transfer",
        icon: null,
        seq: "993",
        groupCode: "G13",
        groupName: "ระบบบริหารสินทรัพย์ถาวร"
    },
    {
        id: 48,
        code: "ASBORROW",
        type: "MENU",
        label: "ยืม-คืนสินทรัพย์",
        href: "/asset/borrow",
        icon: null,
        seq: "994",
        groupCode: "G13",
        groupName: "ระบบบริหารสินทรัพย์ถาวร"
    },
    {
        id: 49,
        code: "ASREPAIR",
        type: "MENU",
        label: "ซ่อมบำรุงสินทรัพย์",
        href: "/asset/repair",
        icon: null,
        seq: "995",
        groupCode: "G13",
        groupName: "ระบบบริหารสินทรัพย์ถาวร"
    },
    {
        id: 50,
        code: "ASDISP",
        type: "MENU",
        label: "จำหน่ายสินทรัพย์",
        href: "/asset/dispose",
        icon: null,
        seq: "996",
        groupCode: "G13",
        groupName: "ระบบบริหารสินทรัพย์ถาวร"
    },
    {
        id: 51,
        code: "ASREPORT",
        type: "MENU",
        label: "รายงานสินทรัพย์",
        href: "/asset/reports",
        icon: null,
        seq: "997",
        groupCode: "G13",
        groupName: "ระบบบริหารสินทรัพย์ถาวร"
    },

    // --- กลุ่ม G14: ระบบวัสดุคงคลัง ---
    {
        id: 52,
        code: "G14",
        type: "GROUP",
        label: "ระบบวัสดุคงคลัง",
        href: null,
        icon: "FaBox",
        seq: "1000",
        groupCode: null,
        groupName: null
    },
    {
        id: 53,
        code: "INALL",
        type: "MENU",
        label: "หน้าหลัก",
        href: "/inventory/index",
        icon: null,
        seq: "1001",
        groupCode: "G14",
        groupName: "ระบบวัสดุคงคลัง"
    },
    {
        id: 54,
        code: "INSET",
        type: "MENU",
        label: "ข้อมูลวัสดุ",
        href: "/inventory/item",
        icon: null,
        seq: "1002",
        groupCode: "G14",
        groupName: "ระบบวัสดุคงคลัง"
    },
    {
        id: 55,
        code: "INREC",
        type: "MENU",
        label: "รับเข้าวัสดุ",
        href: "/inventory/receive",
        icon: null,
        seq: "1003",
        groupCode: "G14",
        groupName: "ระบบวัสดุคงคลัง"
    },
    {
        id: 56,
        code: "INISSUE",
        type: "MENU",
        label: "เบิกจ่ายวัสดุ",
        href: "/inventory/issue",
        icon: null,
        seq: "1004",
        groupCode: "G14",
        groupName: "ระบบวัสดุคงคลัง"
    },
    {
        id: 57,
        code: "IN",
        type: "MENU",
        label: "คงคลัง/ตรวจนับวัสดุ",
        href: "/inventory/stock",
        icon: null,
        seq: "1005",
        groupCode: "G14",
        groupName: "ระบบวัสดุคงคลัง"
    },
    {
        id: 58,
        code: "INREPORT",
        type: "MENU",
        label: "รายงานวัสดุคงคลัง",
        href: "/inventory/reports",
        icon: null,
        seq: "1006",
        groupCode: "G14",
        groupName: "ระบบวัสดุคงคลัง"
    }
];