export enum DepartmentGroup {
  BOARD = "คณะกรรมการ",
  TOP_MANAGEMENT = "ผู้บริหารระดับสูง",
  INTERNAL_AUDIT = "สำนักตรวจสอบ",
  DIRECTOR_OFFICE = "สำนักงานผู้อำนวยการ",
  DEPUTY_ADMIN = "รองผู้อำนวยการบริหาร",
  DEPUTY_TECHNICAL = "รองผู้อำนวยการวิชาการและแผน",
  DEPUTY_OPERATION = "รองผู้อำนวยการปฏิบัติการ"
}

export enum Department {
  // Board
  AUDIT_COMMITTEE = "คณะกรรมการตรวจสอบ",
  WMA_COMMITTEE = "คณะกรรมการองค์กรจัดการน้ำเสีย",

  // Top
  DIRECTOR = "ผู้อำนวยการองค์การจัดการน้ำเสีย",
  ASSISTANT_DIRECTOR = "ผู้ช่วยอำนวยการ",

  // Internal Audit
  INTERNAL_AUDIT = "สำนักตรวจสอบภายใน",

  // Director Office
  CENTRAL = "กองกลาง",
  LEGAL = "กองกฎหมาย",
  PR = "กองประชาสัมพันธ์",
  GOVERNANCE = "กองธรรมาภิบาลและโครงการพิเศษ",

  // Deputy Admin
  ADMIN_SUPPORT = "กองพัสดุและบริการ",
  HR = "กองทรัพยากรบุคคล",
  ACCOUNTING = "กองบัญชี",
  FINANCE = "กองการเงิน",
  BUDGET = "กองงบประมาณ",

  // Deputy Technical
  POLICY = "กองนโยบายและแผน",
  RISK = "กองบริหารความเสี่ยงและควบคุมภายใน",
  STATISTIC = "กองสถิติพิเศษและประเมินผล",
  ENGINEERING_STANDARD = "กองมาตรฐานวิศวกรรม",
  PROJECT_MANAGEMENT = "กองพัฒนาและบริหารโครงการ",

  // Deputy Operation
  OPERATION1_CENTER = "กองประสานงานกลาง 1",
  OPERATION1_BRANCH = "สำนักงานจัดการน้ำเสียสาขา (ฝ่ายจัดการน้ำเสีย 1)",
  OPERATION2_CENTER = "กองประสานงานกลาง 2",
  OPERATION2_BRANCH = "สำนักงานจัดการน้ำเสียสาขา (ฝ่ายจัดการน้ำเสีย 2)",
  REVENUE = "กองการจัดเก็บรายได้",
  REVENUE_SYSTEM = "กองวิเคราะห์และพัฒนาระบบการจัดเก็บรายได้"
}

export const departmentOptions = [
  {
    label: "คณะกรรมการ",
    options: [
      { value: Department.AUDIT_COMMITTEE, label: Department.AUDIT_COMMITTEE },
      { value: Department.WMA_COMMITTEE, label: Department.WMA_COMMITTEE }
    ]
  },
  {
    label: "ผู้บริหารระดับสูง",
    options: [
      { value: Department.DIRECTOR, label: Department.DIRECTOR },
      { value: Department.ASSISTANT_DIRECTOR, label: Department.ASSISTANT_DIRECTOR }
    ]
  },
  {
    label: "สำนักตรวจสอบ",
    options: [
      { value: Department.INTERNAL_AUDIT, label: Department.INTERNAL_AUDIT }
    ]
  },
  {
    label: "สำนักงานผู้อำนวยการ",
    options: [
      { value: Department.CENTRAL, label: Department.CENTRAL },
      { value: Department.LEGAL, label: Department.LEGAL },
      { value: Department.PR, label: Department.PR },
      { value: Department.GOVERNANCE, label: Department.GOVERNANCE }
    ]
  },
  {
    label: "รองผู้อำนวยการบริหาร",
    options: [
      { value: Department.ADMIN_SUPPORT, label: Department.ADMIN_SUPPORT },
      { value: Department.HR, label: Department.HR },
      { value: Department.ACCOUNTING, label: Department.ACCOUNTING },
      { value: Department.FINANCE, label: Department.FINANCE },
      { value: Department.BUDGET, label: Department.BUDGET }
    ]
  },
  {
    label: "รองผู้อำนวยการวิชาการและแผน",
    options: [
      { value: Department.POLICY, label: Department.POLICY },
      { value: Department.RISK, label: Department.RISK },
      { value: Department.STATISTIC, label: Department.STATISTIC },
      { value: Department.ENGINEERING_STANDARD, label: Department.ENGINEERING_STANDARD },
      { value: Department.PROJECT_MANAGEMENT, label: Department.PROJECT_MANAGEMENT }
    ]
  },
  {
    label: "รองผู้อำนวยการปฏิบัติการ",
    options: [
      { value: Department.OPERATION1_CENTER, label: Department.OPERATION1_CENTER },
      { value: Department.OPERATION1_BRANCH, label: Department.OPERATION1_BRANCH },
      { value: Department.OPERATION2_CENTER, label: Department.OPERATION2_CENTER },
      { value: Department.OPERATION2_BRANCH, label: Department.OPERATION2_BRANCH },
      { value: Department.REVENUE, label: Department.REVENUE },
      { value: Department.REVENUE_SYSTEM, label: Department.REVENUE_SYSTEM }
    ]
  }
];