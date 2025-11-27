import { Department, DepartmentGroup } from './mockDepartment'; 

// ==========================================
// 1. MASTER DATA (ทะเบียนข้อมูลหลัก)
// ==========================================

export interface FSNStructure {
  group: string;  // เช่น 10 (วัสดุสำนักงาน)
  class: string;  // เช่น 01 (กระดาษ)
  type: string;   // เช่น 001 (A4)
}

export interface UnitConversion {
  name: string;       // ชื่อหน่วย (เช่น "กล่อง")
  factor: number;     // อัตราส่วนเทียบกับหน่วยหลัก (เช่น 5)
  dimension?: string; // ขนาด (กxยxส)
  barcode?: string;   // Barcode ของหน่วยแพ็คเกจนี้ (ถ้ามี)
}

export interface MaterialMaster {
  id: string;
  fsn: FSNStructure;
  fullCode: string;   // รหัส FSN เต็มรูปแบบ (Generated)
  name: string;       // ชื่อเรียก
  genericName?: string; // ชื่อสามัญทางยา/วัสดุ
  
  baseUnit: string;   // หน่วยนับหลัก (Base Unit) ที่ใช้ตัดสต็อก
  packagings?: UnitConversion[]; // หน่วยนับรอง
  
  category: 'CHEMICAL' | 'LAB' | 'PPE' | 'SPARE_PART' | 'GENERAL';
  minStock: number;   // จุดสั่งซื้อ (Reorder Point)
  maxStock: number;   // จุดสูงสุด (Max Level)
  
  imageUrl?: string;  // ลิงก์รูปภาพ
  isActive: boolean;  // สถานะการใช้งาน
  defaultWarehouseId?: string;
  locationDetail?: string; // ระบุโซนจัดเก็บกว้างๆ
}

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
}

// ==========================================
// 2. INVENTORY CONTROL (ควบคุมสต็อก & FIFO)
// ==========================================

export interface InventoryLot {
  id: string;
  materialId: string;
  warehouseId: string;
  
  lotNo: string;       // เลขที่ Lot (Gen Auto หรือระบุเอง)
  receiveDate: string; // วันที่รับของ (หัวใจของ FIFO sorting)
  expiryDate?: string; // วันหมดอายุ
  
  locationCode: string; // พิกัดละเอียด (เช่น A-01-02)
  
  initialQty: number;   // จำนวนรับเข้าตั้งต้น
  currentQty: number;   // จำนวนคงเหลือปัจจุบัน (ลดลงเรื่อยๆ เมื่อมีการเบิก)
  costPerUnit: number;  // ต้นทุนต่อหน่วย (สำคัญสำหรับรายงานมูลค่า)
}

// ==========================================
// 3. TRANSACTIONS (ธุรกรรม รับ-จ่าย-นับ)
// ==========================================

export type TransactionType = 
  | 'RECEIPT_PURCHASE'  // รับจากการซื้อ
  | 'RECEIPT_RETURN'    // รับคืน
  | 'RECEIPT_DONATION'  // รับบริจาค
  | 'RECEIPT_TRANSFER'  // รับโอนย้าย
  | 'ISSUE_REQ'         // จ่ายใบเบิกปกติ
  | 'ISSUE_TRANSFER'    // จ่ายโอนย้าย
  | 'ISSUE_EXPIRE'      // ตัดจำหน่ายหมดอายุ
  | 'ADJUST_COUNT';     // ปรับปรุงจากการตรวจนับ

export interface Transaction {
  id: string;
  type: TransactionType;
  docRefNo: string;     // เลขที่เอกสารอ้างอิง (PO, ใบเบิก)
  date: string;         // วันเวลาทำรายการ (ISO String)
  
  // Link ข้อมูล
  materialId: string;
  warehouseId: string;
  lotId: string;        // *สำคัญ* ตัดจาก Lot ไหน
  
  // จำนวนและมูลค่า
  qty: number;          // จำนวน (+ คือรับ, - คือจ่าย)
  unit: string;
  costPerUnit: number;  // บันทึกต้นทุน ณ วันที่ทำรายการ
  totalValue: number;   // qty * costPerUnit

  // ข้อมูลเพิ่มเติมสำหรับการเบิก (Issuing Details)
  departmentCode?: Department | string; // หน่วยงานที่เบิก
  budgetYear?: string;     // ปีงบประมาณ (เช่น 2567)
  budgetCode?: string;     // รหัสงบประมาณ
  objective?: string;      // วัตถุประสงค์การเบิก
  
  // ผู้เกี่ยวข้อง & ลายเซ็น
  requesterName?: string;       // ผู้ขอเบิก
  requesterSignature?: string;  // URL/Base64 ลายเซ็น
  approverName?: string;        // ผู้อนุมัติ
  approverSignature?: string;   // URL/Base64 ลายเซ็น
  receiverName?: string;        // ผู้รับของ
  
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
}

// ==========================================
// 4. COUNTING (การตรวจนับพัสดุ)
// ==========================================

export interface StockCountSession {
  id: string;
  warehouseId: string;
  name: string;           // เช่น "ตรวจนับประจำเดือน พ.ย."
  countDate: string;
  status: 'OPEN' | 'CLOSED';
  items: StockCountItem[];
}

export interface StockCountItem {
  materialId: string;
  lotId: string;          // ต้องนับแยก Lot
  systemQty: number;      // ยอดในระบบตอนกดเริ่มนับ
  actualQty: number;      // ยอดที่นับได้จริง
  diffQty: number;        // ผลต่าง
  remark?: string;
}

// ==========================================
// 1. Mock: Warehouses (ข้อมูลคลัง)
// ==========================================
export const mockWarehouses: Warehouse[] = [
  { id: 'WH01', code: 'MAIN', name: 'คลังพัสดุกลาง', isActive: true },
  { id: 'WH02', code: 'CHEM', name: 'คลังเคมีและยา', isActive: true },
  { id: 'WH03', code: 'SITE-A', name: 'หน้างานก่อสร้างโซน A', isActive: true },
  { id: 'WH04', code: 'OLD', name: 'คลังพัสดุชำรุด', isActive: false },
];

// ==========================================
// 2. Mock: Material Master (ทะเบียนวัสดุ)
// ==========================================
export const mockMaterials: MaterialMaster[] = [
  // 1. เคมีภัณฑ์ (มีบรรจุภัณฑ์ซับซ้อน)
  {
    id: 'MAT-001',
    fsn: { group: '10', class: '01', type: '001' },
    fullCode: '10-01-001',
    name: 'คลอรีนผง 90% (Chlorine Powder)',
    genericName: 'Trichloroisocyanuric Acid',
    baseUnit: 'กก.',
    packagings: [
      { name: 'ถัง', factor: 50, dimension: '50x50x80cm' }, // 1 ถัง = 50 กก.
      { name: 'กระสอบ', factor: 20 }
    ],
    category: 'CHEMICAL',
    minStock: 200, // ต้องมีอย่างน้อย 4 ถัง
    maxStock: 1000,
    isActive: true,
    locationDetail: 'Zone C (วัตถุอันตราย)',
    defaultWarehouseId: 'WH02'
  },
  // 2. วัสดุสำนักงาน (ของใช้ทั่วไป)
  {
    id: 'MAT-002',
    fsn: { group: '20', class: '05', type: '009' },
    fullCode: '20-05-009',
    name: 'กระดาษ A4 80แกรม Double A',
    baseUnit: 'รีม',
    packagings: [
      { name: 'กล่อง', factor: 5, barcode: '8851234567890' } // 1 กล่อง = 5 รีม
    ],
    category: 'GENERAL',
    minStock: 50,
    maxStock: 500,
    isActive: true,
    locationDetail: 'Zone A ชั้น 2'
  },
  // 3. อะไหล่ (Spare Part)
  {
    id: 'MAT-003',
    fsn: { group: '35', class: '10', type: '005' },
    fullCode: '35-10-005',
    name: 'บอลวาล์ว PVC 2 นิ้ว',
    baseUnit: 'ตัว',
    category: 'SPARE_PART',
    minStock: 10,
    maxStock: 50,
    isActive: true,
    locationDetail: 'Zone S ตู้เก็บอะไหล่ประปา'
  },
  // 4. อุปกรณ์ป้องกันภัย (PPE)
  {
    id: 'MAT-004',
    fsn: { group: '40', class: '01', type: '001' },
    fullCode: '40-01-001',
    name: 'ถุงมือยางแพทย์ (กล่อง 100 ชิ้น)',
    baseUnit: 'กล่อง',
    category: 'PPE',
    minStock: 100,
    maxStock: 1000,
    isActive: true
  },
  // 5. รายการยกเลิกใช้ (Inactive)
  {
    id: 'MAT-005',
    fsn: { group: '99', class: '99', type: '999' },
    fullCode: '99-99-999',
    name: 'เครื่องพิมพ์ดีดเก่า',
    baseUnit: 'เครื่อง',
    category: 'GENERAL',
    minStock: 0,
    maxStock: 0,
    isActive: false
  }
];

// ==========================================
// 3. Mock: Inventory Lots (สต็อกคงเหลือปัจจุบัน)
// ==========================================
// จำลองสถานการณ์: คลอรีน (MAT-001) มี 2 Lot เข้ามาไม่พร้อมกัน (เพื่อเทส FIFO)
export const mockInventoryLots: InventoryLot[] = [
  // MAT-001: Lot เก่า (เข้า พ.ย. 2023) -> ต้องถูกตัดก่อน
  {
    id: 'LOT-101',
    materialId: 'MAT-001',
    warehouseId: 'WH02',
    lotNo: 'LOT-231101',
    receiveDate: '2023-11-01',
    expiryDate: '2024-11-01', // ใกล้หมดอายุ
    locationCode: 'C-01-A',
    initialQty: 500, // เข้ามา 10 ถัง
    currentQty: 50,  // เหลือ 1 ถัง (ถูกใช้ไปเกือบหมด)
    costPerUnit: 120 // ราคาเก่า ถูกกว่า
  },
  // MAT-001: Lot ใหม่ (เข้า ม.ค. 2024) -> ตัดทีหลัง
  {
    id: 'LOT-102',
    materialId: 'MAT-001',
    warehouseId: 'WH02',
    lotNo: 'LOT-240115',
    receiveDate: '2024-01-15',
    expiryDate: '2025-01-15',
    locationCode: 'C-01-B',
    initialQty: 1000,
    currentQty: 1000, // ยังเต็มอยู่
    costPerUnit: 135  // ราคาขึ้น
  },
  // MAT-002: กระดาษ A4
  {
    id: 'LOT-201',
    materialId: 'MAT-002',
    warehouseId: 'WH01',
    lotNo: 'PO-66/099',
    receiveDate: '2023-12-20',
    locationCode: 'A-02-01',
    initialQty: 200,
    currentQty: 150,
    costPerUnit: 110
  },
  // MAT-003: บอลวาล์ว (เหลือน้อยกว่า Min Stock = 10 -> ต้องแจ้งเตือน)
  {
    id: 'LOT-301',
    materialId: 'MAT-003',
    warehouseId: 'WH01',
    lotNo: 'INV-2023-99',
    receiveDate: '2023-06-01',
    locationCode: 'S-05-01',
    initialQty: 50,
    currentQty: 5, // < Min Stock !!
    costPerUnit: 45
  }
];

// ==========================================
// 4. Mock: Transactions (ประวัติการเคลื่อนไหว)
// ==========================================
export const mockTransactions: Transaction[] = [
  // 1. รับของเข้า (Purchase) - สร้าง Lot 101
  {
    id: 'TX-001',
    type: 'RECEIPT_PURCHASE',
    docRefNo: 'PO-66-050',
    date: '2023-11-01',
    materialId: 'MAT-001',
    warehouseId: 'WH02',
    lotId: 'LOT-101',
    qty: 500,
    unit: 'กก.',
    costPerUnit: 120,
    totalValue: 60000,
    status: 'COMPLETED',
    receiverName: 'นายสมชาย รับของ'
  },
  // 2. เบิกของออก (Issue Req) - ตัดจาก Lot 101 บางส่วน
  {
    id: 'TX-002',
    type: 'ISSUE_REQ',
    docRefNo: 'REQ-66-001',
    date: '2023-11-10',
    materialId: 'MAT-001',
    warehouseId: 'WH02',
    lotId: 'LOT-101',
    qty: -100, // จ่ายออกเป็นลบ
    unit: 'กก.',
    costPerUnit: 120,
    totalValue: -12000,
    departmentCode: Department.OPERATION2_BRANCH,
    objective: 'ปรับสภาพน้ำเสียประจำสัปดาห์',
    requesterName: 'นางสาวใจดี',
    approverName: 'ผอ.กองช่าง',
    status: 'APPROVED'
  },
  // 3. รับบริจาค (Donation)
  {
    id: 'TX-003',
    type: 'RECEIPT_DONATION',
    docRefNo: 'DON-24-001',
    date: '2024-01-05',
    materialId: 'MAT-004', // ถุงมือยาง
    warehouseId: 'WH01',
    lotId: 'LOT-GEN-999', // สมมติว่ามี Lot นี้
    qty: 200,
    unit: 'กล่อง',
    costPerUnit: 0, // ของบริจาคต้นทุน 0 หรือประเมินราคาตลาด
    totalValue: 0,
    status: 'COMPLETED',
    receiverName: 'หัวหน้าคลัง'
  },
  // 4. ตัดจำหน่ายของหมดอายุ (Expire)
  {
    id: 'TX-004',
    type: 'ISSUE_EXPIRE',
    docRefNo: 'EXP-24-001',
    date: '2024-01-20',
    materialId: 'MAT-001',
    warehouseId: 'WH02',
    lotId: 'LOT-OLD-001', // Lot เก่ามากที่หมดอายุแล้ว
    qty: -20,
    unit: 'กก.',
    costPerUnit: 120,
    totalValue: -2400,
    status: 'APPROVED',
    approverName: 'คณะกรรมการตรวจสอบพัสดุ'
  },
  // 5. ปรับปรุงยอดจากการนับสต็อก (Adjustment) - ของหาย
  {
    id: 'TX-005',
    type: 'ADJUST_COUNT',
    docRefNo: 'COUNT-JAN-24',
    date: '2024-01-31',
    materialId: 'MAT-002',
    warehouseId: 'WH01',
    lotId: 'LOT-201',
    qty: -2, // หายไป 2 รีม
    unit: 'รีม',
    costPerUnit: 110,
    totalValue: -220,
    status: 'COMPLETED',
    objective: 'ปรับปรุงยอดจากการตรวจนับประจำเดือน ม.ค.'
  }
];

// ==========================================
// 5. Mock: Stock Counting (การตรวจนับ)
// ==========================================
export const mockStockCountSession: StockCountSession = {
  id: 'SESS-2024-01',
  warehouseId: 'WH01',
  name: 'ตรวจนับพัสดุประจำปี 2567 (ครั้งที่ 1)',
  countDate: '2024-01-31',
  status: 'CLOSED',
  items: [
    // 1. นับตรง (Actual = System)
    {
      materialId: 'MAT-002',
      lotId: 'LOT-201',
      systemQty: 152,
      actualQty: 152,
      diffQty: 0,
      remark: 'ครบถ้วน'
    },
    // 2. นับแล้วของขาด (Actual < System)
    {
      materialId: 'MAT-003',
      lotId: 'LOT-301',
      systemQty: 6,
      actualQty: 5,
      diffQty: -1, // หายไป 1 ตัว
      remark: 'หาไม่เจอในชั้นวาง อาจชำรุดแล้วทิ้งไม่ได้ตัดยอด'
    },
    // 3. นับแล้วของเกิน (Actual > System)
    {
      materialId: 'MAT-004',
      lotId: 'LOT-405', // สมมติ Lot
      systemQty: 50,
      actualQty: 52,
      diffQty: 2, // เกินมา 2 กล่อง
      remark: 'อาจมีการรับคืนแล้วไม่ได้บันทึก'
    }
  ]
};