import { Department, DepartmentGroup } from './mockDepartment'; 

// --- 1. Type Definitions & Interfaces ---

export type AssetStatus = 
  | "ปกติ" 
  | "ชำรุด" 
  | "เสื่อมสภาพ" 
  | "สูญหาย" 
  | "จำหน่าย" 
  | "ถูกยืม" 
  | "ซ่อมบำรุง";

export type MainCategory = "durable" | "land" | "building" | "intangible";

export interface Asset {
  // --- Identity ---
  id: string;
  fiscalYear: number;
  name: string;
  image?: string;

  // --- Classification ---
  mainCategory: MainCategory; 
  subCategory: string;       
  category: string; // เก็บไว้เพื่อให้ Compatible กับโค้ดเก่าที่อาจจะเรียกใช้

  // --- Details ---
  brand?: string;
  model?: string;
  serial?: string;
  
  // --- Location & Owner ---
  department: string;
  location: string;
  personInCharge?: string;
  status: AssetStatus;

  // --- Finance ---
  value: number;
  salvageValue?: number;
  usefulLife?: number;
  
  // --- Acquisition ---
  purchaseDate?: string;     
  receiveDate: string;       
  budgetSource?: string;     
  vendorName?: string;
  
  // --- Warranty ---
  warrantyStart?: string;
  warrantyEnd?: string;

  // --- Specific Fields ---
  // Vehicle
  licensePlate?: string;     
  chassisNo?: string;        
  engineNo?: string;         
  cc?: number;               

  // Land
  deedNumber?: string;       
  landNumber?: string;       
  surveyPage?: string;       
  rai?: number;              
  ngan?: number;             
  wah?: number;              

  // Building
  address?: string;          
  areaSize?: number;         
  structureType?: string;    
}

// --- Action Interfaces ---

export interface TransferAction {
  id: string;
  assetId: string;
  fromDept: string;
  toDept: string;
  transferDate: string;
  note?: string;
  approvedBy?: string;
}

export interface BorrowAction {
  id: string;
  assetId: string;
  borrower: string;
  borrowDate: string;
  expectedReturnDate?: string;
  returnDate?: string | null;
  status: "กำลังยืม" | "คืนแล้ว";
  note?: string;
}

export interface RepairAction {
  id: string;
  assetId: string;
  issue: string;
  requester: string;
  status: "รอดำเนินการ" | "กำลังซ่อม" | "ซ่อมเสร็จแล้ว";
  repairDate?: string;
  cost?: number; // เพิ่มค่าซ่อม
  note?: string;
}

export interface DisposalAction {
  id: string;
  assetId: string;
  reason: "ชำรุด" | "เสื่อมสภาพ" | "ขายออก" | "บริจาค" | "สูญหาย";
  disposalDate: string;
  salePrice?: number; // ราคาขาย (ถ้ามี)
  note?: string;
  approvedBy: string;
}

// --- 2. Mock Data (Assets) ---

export const mockAssets: Asset[] = [
  // ==========================================
  // หมวด 1: ครุภัณฑ์คอมพิวเตอร์ (Computer) - 5 รายการ
  // ==========================================
  {
    id: "AST-2568-001",
    fiscalYear: 2568,
    name: "คอมพิวเตอร์ตั้งโต๊ะ Dell OptiPlex 7090",

    // Classification
    mainCategory: "durable",
    subCategory: "computer",
    category: "คอมพิวเตอร์",

    // Details
    brand: "Dell",
    model: "OptiPlex 7090",
    serial: "SN-DELL-001",

    // Location
    department: Department.CENTRAL,
    location: "สำนักงาน ชั้น 3",
    personInCharge: "สมชาย ใจดี",

    // Finance
    value: 25000,
    salvageValue: 2000,        // เพิ่ม
    usefulLife: 5,             // อายุการใช้งาน 5 ปี

    // Acquisition
    purchaseDate: "2024-12-20", // เพิ่ม
    receiveDate: "2025-01-01",
    budgetSource: "งบประมาณแผ่นดิน", // เพิ่ม
    vendorName: "บริษัท เดลล์ (ประเทศไทย)", // เพิ่ม

    // Warranty
    warrantyStart: "2025-01-01",
    warrantyEnd: "2028-01-01",

    // Status
    status: "ปกติ",
},
  {
    id: "AST-2568-002",
    fiscalYear: 2568,
    name: "MacBook Pro M3 14-inch",
    mainCategory: "durable",
    subCategory: "computer",
    category: "โน้ตบุ๊ก",
    brand: "Apple",
    model: "MacBook Pro M3",
    serial: "SN-APPLE-9988",
    value: 59900,
    receiveDate: "2025-01-15",
    warrantyStart: "2025-01-15",
    warrantyEnd: "2026-01-15",
    status: "ถูกยืม",
    location: "แผนกการตลาด",
    department: Department.PR,
  },
  {
    id: "AST-2568-003",
    fiscalYear: 2568,
    name: "Server Dell PowerEdge R750",
    mainCategory: "durable",
    subCategory: "computer",
    category: "เซิร์ฟเวอร์",
    brand: "Dell",
    model: "PowerEdge R750",
    serial: "SN-SRV-750",
    value: 120000,
    receiveDate: "2025-01-10",
    warrantyStart: "2025-01-10",
    warrantyEnd: "2030-01-10",
    status: "ปกติ",
    location: "ห้อง Server Room",
    department: Department.CENTRAL,
  },
  {
    id: "AST-2568-004",
    fiscalYear: 2568,
    name: "iPad Air 5 (2022) Wi-Fi",
    mainCategory: "durable",
    subCategory: "computer",
    category: "แท็บเล็ต",
    brand: "Apple",
    model: "iPad Air 5",
    serial: "SN-IPAD-555",
    value: 23900,
    receiveDate: "2025-02-01",
    warrantyStart: "2025-02-01",
    warrantyEnd: "2026-02-01",
    status: "ปกติ",
    location: "แผนกขาย",
    department: Department.REVENUE,
  },
  {
    id: "AST-2568-005",
    fiscalYear: 2568,
    name: "Cisco Switch Catalyst 9200",
    mainCategory: "durable",
    subCategory: "computer",
    category: "อุปกรณ์เครือข่าย",
    brand: "Cisco",
    model: "Catalyst 9200",
    serial: "SN-CISCO-9200",
    value: 45000,
    receiveDate: "2024-12-20",
    warrantyStart: "2024-12-20",
    warrantyEnd: "2029-12-20",
    status: "ซ่อมบำรุง",
    location: "ตู้ Rack ชั้น 2",
    department: Department.CENTRAL,
  },

  // ==========================================
  // หมวด 2: ยานพาหนะ (Vehicle) - 5 รายการ
  // ==========================================
  {
    id: "AST-VEH-001",
    fiscalYear: 2567,
    name: "รถตู้ Toyota Commuter",
    mainCategory: "durable",
    subCategory: "vehicle",
    category: "รถยนต์",
    brand: "Toyota",
    model: "Commuter",
    licensePlate: "นข-5555 กทม",
    chassisNo: "MRO-COM-001",
    engineNo: "ENG-COM-001",
    cc: 2800,
    value: 1250000,
    receiveDate: "2024-03-15",
    status: "ปกติ",
    location: "โรงจอดรถอาคาร 1",
    department: Department.CENTRAL,
  },
  {
    id: "AST-VEH-002",
    fiscalYear: 2567,
    name: "รถกระบะ Isuzu D-Max",
    mainCategory: "durable",
    subCategory: "vehicle",
    category: "รถยนต์",
    brand: "Isuzu",
    model: "D-Max Spacecab",
    licensePlate: "ยร-1234 ชลบุรี",
    value: 750000,
    receiveDate: "2024-06-20",
    status: "ถูกยืม",
    location: "ไซท์งานก่อสร้าง",
    department: Department.ENGINEERING_STANDARD,
  },
  {
    id: "AST-VEH-003",
    fiscalYear: 2566,
    name: "รถเก๋ง Honda Civic",
    mainCategory: "durable",
    subCategory: "vehicle",
    category: "รถยนต์",
    brand: "Honda",
    model: "Civic EL+",
    licensePlate: "กท-9988 กทม",
    value: 990000,
    receiveDate: "2023-11-05",
    status: "ปกติ",
    location: "ลานจอดผู้บริหาร",
    department: Department.DIRECTOR,
  },
  {
    id: "AST-VEH-004",
    fiscalYear: 2565,
    name: "รถจักรยานยนต์ Honda Wave 110i (คันที่ 1)",
    mainCategory: "durable",
    subCategory: "vehicle",
    category: "รถจักรยานยนต์",
    licensePlate: "1กข-4567",
    value: 45000,
    receiveDate: "2022-02-10",
    status: "ปกติ",
    location: "จุดจอดรถรับส่ง",
    department: Department.ADMIN_SUPPORT,
  },
  {
    id: "AST-VEH-005",
    fiscalYear: 2560,
    name: "รถบรรทุก 6 ล้อ Hino",
    mainCategory: "durable",
    subCategory: "vehicle",
    category: "รถบรรทุก",
    licensePlate: "80-1122 นนทบุรี",
    value: 1800000,
    receiveDate: "2017-08-15",
    status: "จำหน่าย",
    location: "โกดังสินค้า",
    department: Department.ADMIN_SUPPORT,
  },

  // ==========================================
  // หมวด 3: ที่ดิน (Land) - 5 รายการ
  // ==========================================
  {
    id: "AST-LAND-001",
    fiscalYear: 2550,
    name: "ที่ดินสำนักงานใหญ่ (แปลงหน้า)",
    mainCategory: "land",
    subCategory: "land_with_building",
    category: "ที่ดิน",
    deedNumber: "111222",
    rai: 5,
    ngan: 2,
    wah: 50,
    value: 50000000,
    receiveDate: "2007-01-01",
    status: "ปกติ",
    location: "ถ.วิภาวดีรังสิต",
    department: Department.ADMIN_SUPPORT,
  },
  {
    id: "AST-LAND-002",
    fiscalYear: 2555,
    name: "ที่ดินโกดังบางนา",
    mainCategory: "land",
    subCategory: "land_with_building",
    category: "ที่ดิน",
    deedNumber: "333444",
    rai: 10,
    ngan: 0,
    wah: 0,
    value: 25000000,
    receiveDate: "2012-05-20",
    status: "ปกติ",
    location: "ถ.บางนา-ตราด",
    department: Department.ADMIN_SUPPORT,
  },
  {
    id: "AST-LAND-003",
    fiscalYear: 2560,
    name: "ที่ดินเปล่า รอพัฒนา (ปทุมธานี)",
    mainCategory: "land",
    subCategory: "land_empty",
    category: "ที่ดิน",
    deedNumber: "555666",
    rai: 20,
    value: 12000000,
    receiveDate: "2017-09-15",
    status: "ปกติ",
    location: "อ.คลองหลวง",
    department: Department.ADMIN_SUPPORT,
  },
  {
    id: "AST-LAND-004",
    fiscalYear: 2562,
    name: "ที่ดินสาขาเชียงใหม่",
    mainCategory: "land",
    subCategory: "land_with_building",
    category: "ที่ดิน",
    deedNumber: "777888",
    rai: 1,
    ngan: 3,
    wah: 10,
    value: 8500000,
    receiveDate: "2019-03-10",
    status: "ปกติ",
    location: "อ.เมือง เชียงใหม่",
    department: Department.OPERATION1_BRANCH,
  },
  {
    id: "AST-LAND-005",
    fiscalYear: 2558,
    name: "ที่ดินรกร้าง (รอจำหน่าย)",
    mainCategory: "land",
    subCategory: "land_empty",
    category: "ที่ดิน",
    deedNumber: "999000",
    rai: 3,
    value: 4000000,
    receiveDate: "2015-11-11",
    status: "เสื่อมสภาพ",
    location: "จ.อยุธยา",
    department: Department.ADMIN_SUPPORT,
  },

  // ==========================================
  // หมวด 4: อาคารและสิ่งก่อสร้าง (Building) - 5 รายการ
  // ==========================================
  {
    id: "AST-BLD-001",
    fiscalYear: 2552,
    name: "อาคารสำนักงานใหญ่ 8 ชั้น",
    mainCategory: "building",
    subCategory: "office_building",
    category: "อาคาร",
    address: "เลขที่ 1 ถ.วิภาวดี",
    areaSize: 8000,
    structureType: "คอนกรีตเสริมเหล็ก",
    value: 120000000,
    receiveDate: "2009-02-14",
    status: "ปกติ",
    location: "สำนักงานใหญ่",
    department: Department.ADMIN_SUPPORT,
  },
  {
    id: "AST-BLD-002",
    fiscalYear: 2556,
    name: "โกดังสินค้า A",
    mainCategory: "building",
    subCategory: "warehouse",
    category: "อาคาร",
    areaSize: 2000,
    structureType: "โครงเหล็ก",
    value: 15000000,
    receiveDate: "2013-06-01",
    status: "ซ่อมบำรุง",
    location: "บางนา",
    department: Department.ADMIN_SUPPORT,
  },
  {
    id: "AST-BLD-003",
    fiscalYear: 2556,
    name: "ป้อมรปภ. หน้าประตู 1",
    mainCategory: "building",
    subCategory: "other",
    category: "สิ่งก่อสร้าง",
    areaSize: 9,
    value: 150000,
    receiveDate: "2013-06-01",
    status: "ปกติ",
    location: "ทางเข้าหลัก",
    department: Department.CENTRAL,
  },
  {
    id: "AST-BLD-004",
    fiscalYear: 2560,
    name: "โรงอาหารพนักงาน",
    mainCategory: "building",
    subCategory: "canteen",
    category: "อาคาร",
    areaSize: 400,
    value: 3500000,
    receiveDate: "2017-04-20",
    status: "ปกติ",
    location: "ด้านหลังอาคาร 1",
    department: Department.HR,
  },
  {
    id: "AST-BLD-005",
    fiscalYear: 2563,
    name: "อาคารสาขาเชียงใหม่",
    mainCategory: "building",
    subCategory: "office_building",
    category: "อาคาร",
    areaSize: 300,
    value: 5000000,
    receiveDate: "2020-01-15",
    status: "ปกติ",
    location: "จ.เชียงใหม่",
    department: Department.OPERATION1_BRANCH,
  },

  // ==========================================
  // หมวด 5: ครุภัณฑ์สำนักงาน/เฟอร์นิเจอร์ - 5 รายการ
  // ==========================================
  {
    id: "AST-OFF-001",
    fiscalYear: 2568,
    name: "เครื่องถ่ายเอกสาร Fuji Xerox",
    mainCategory: "durable",
    subCategory: "office",
    category: "อุปกรณ์สำนักงาน",
    serial: "SN-XEROX-888",
    value: 150000,
    receiveDate: "2025-01-05",
    status: "ปกติ",
    location: "ห้องเอกสารรวม",
    department: Department.CENTRAL,
  },
  {
    id: "AST-OFF-002",
    fiscalYear: 2567,
    name: "เก้าอี้ Ergonomic Herman Miller (ตัวที่ 1)",
    mainCategory: "durable",
    subCategory: "furniture",
    category: "เฟอร์นิเจอร์",
    value: 45000,
    receiveDate: "2024-11-20",
    status: "ปกติ",
    location: "ห้อง CEO",
    department: Department.DIRECTOR,
  },
  {
    id: "AST-OFF-003",
    fiscalYear: 2567,
    name: "เก้าอี้ Ergonomic Herman Miller (ตัวที่ 2)",
    mainCategory: "durable",
    subCategory: "furniture",
    category: "เฟอร์นิเจอร์",
    value: 45000,
    receiveDate: "2024-11-20",
    status: "ชำรุด",
    location: "ห้องเก็บของเสีย",
    department: Department.DIRECTOR,
  },
  {
    id: "AST-OFF-004",
    fiscalYear: 2566,
    name: "โต๊ะประชุมไม้สัก 12 ที่นั่ง",
    mainCategory: "durable",
    subCategory: "furniture",
    category: "เฟอร์นิเจอร์",
    value: 85000,
    receiveDate: "2023-08-10",
    status: "ปกติ",
    location: "ห้องประชุมใหญ่",
    department: Department.DIRECTOR,
  },
  {
    id: "AST-OFF-005",
    fiscalYear: 2568,
    name: "โปรเจคเตอร์ Epson EB-X06",
    mainCategory: "durable",
    subCategory: "presentation",
    category: "อุปกรณ์นำเสนอ",
    serial: "SN-EPSON-999",
    value: 18900,
    receiveDate: "2025-02-10",
    status: "ปกติ",
    location: "ห้องประชุมใหญ่",
    department: Department.CENTRAL,
  },
];

// --- 3. Mock Data (History Actions) ---

export const mockTransferHistory: TransferAction[] = [
  {
    id: "TR-2568-001",
    assetId: "AST-2568-001", // คอมพิวเตอร์ Dell
    fromDept: Department.ADMIN_SUPPORT,
    toDept: Department.CENTRAL,
    transferDate: "2025-02-12",
    note: "ย้ายเนื่องจากปรับผังองค์กร",
    approvedBy: "หัวหน้าฝ่ายบุคคล"
  },
  {
    id: "TR-2568-002",
    assetId: "AST-OFF-002", 
    fromDept: Department.ADMIN_SUPPORT, 
    toDept: Department.DIRECTOR,
    transferDate: "2025-01-20",
    note: "ส่งมอบทรัพย์สินใหม่",
  }
];

export const mockBorrowHistory: BorrowAction[] = [
  {
    id: "BR-2568-001",
    assetId: "AST-2568-002", // MacBook Pro
    borrower: "กนกพร ศรีสุข",
    borrowDate: "2025-02-10",
    expectedReturnDate: "2025-02-20",
    returnDate: null,
    status: "กำลังยืม",
    note: "ใช้นำเสนองานนอกสถานที่",
  },
  {
    id: "BR-2568-002",
    assetId: "AST-VEH-002", // รถกระบะ Isuzu
    borrower: "นายช่างใหญ่",
    borrowDate: "2025-02-15",
    expectedReturnDate: "2025-02-18",
    returnDate: null,
    status: "กำลังยืม",
    note: "ขนวัสดุก่อสร้างไปไซต์งาน",
  },
  {
    id: "BR-2568-003",
    assetId: "AST-2568-004", // iPad Air
    borrower: "ทีม Sale A",
    borrowDate: "2025-02-05",
    expectedReturnDate: "2025-02-07",
    returnDate: "2025-02-07",
    status: "คืนแล้ว",
  }
];

export const mockRepairHistory: RepairAction[] = [
  {
    id: "RP-2568-001",
    assetId: "AST-2568-005", // Cisco Switch
    issue: "Port Lan เสีย 2 ช่อง",
    requester: "ฝ่ายไอที",
    status: "กำลังซ่อม",
    repairDate: "2025-02-18",
    cost: 5000,
    note: "ส่งเคลมศูนย์ Cisco (On-site service)",
  },
  {
    id: "RP-2568-002",
    assetId: "AST-BLD-002", // โกดังสินค้า A
    issue: "หลังคารั่ว",
    requester: "หัวหน้าคลังสินค้า",
    status: "รอดำเนินการ",
    repairDate: "2025-02-20",
    note: "รออนุมัติงบประมาณซ่อมแซม",
  },
  {
    id: "RP-2568-003",
    assetId: "AST-OFF-003", // เก้าอี้ Herman Miller (ตัวที่เสีย)
    issue: "ล้อหลุด",
    requester: "เลขาหน้าห้อง",
    status: "ซ่อมเสร็จแล้ว",
    repairDate: "2025-01-15",
    cost: 1200,
    note: "เปลี่ยนอะไหล่ล้อใหม่",
  }
];

export const mockDisposalHistory: DisposalAction[] = [
  {
    id: "DS-2568-001",
    assetId: "AST-VEH-005", // รถบรรทุก 6 ล้อ (เก่า)
    reason: "ขายออก",
    disposalDate: "2025-02-01",
    salePrice: 450000,
    note: "ประมูลขายทอดตลาด",
    approvedBy: "คณะกรรมการจำหน่ายสินทรัพย์",
  },
  {
    id: "DS-2568-002",
    assetId: "AST-LAND-005", // ที่ดินรกร้าง
    reason: "เสื่อมสภาพ",
    disposalDate: "2024-12-01",
    note: "พื้นที่ถูกเวนคืน (สมมติ)",
    approvedBy: "CEO",
  }
];