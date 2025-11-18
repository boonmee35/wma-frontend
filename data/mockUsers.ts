export type UserRole = "DPM" | "OPM" | "IT" | "ADMIN";

export interface MockUser {
  id: number;
  email: string;
  password: string;
  name: string;
  prefix: string; // <<< เพิ่มใหม่: คำนำหน้า (นาย, นาง, นางสาว)
  firstName: string;
  lastName: string;
  nationalId: string;
  dateOfBirth: string;
  phoneNumber: string;
  agency: string;
  department: string;
  position: string;
  role: 'DPM' | 'OPM' | 'IT' | 'ADMIN';
  address: string;
  bio: string;
  profileImage: string;
}

export const mockUsers: MockUser[] = [
  // ข้อมูลผู้ใช้ ID 1 (สมชาย ใจดี)
  {
    id: 1,
    email: "dpm@gmail.com",
    password: "123456",
    name: "นายสมชาย ใจดี",
    prefix: "นาย", // <<< เพิ่มค่า prefix
    firstName: "สมชาย",
    lastName: "ใจดี",
    nationalId: "1-2345-67890-12-3",
    dateOfBirth: "1982-01-12",
    phoneNumber: "081-234-5678",
    agency: "กรมป้องกันและบรรเทาสาธารณภัย",
    department: "ฝ่ายจัดการข้อมูลภัยพิบัติ",
    position: "เจ้าหน้าที่บริหารงานทั่วไป",
    role: "DPM",
    address: "99/45 ถนนพหลโยธิน แขวงลาดยาว เขตจตุจักร กรุงเทพมหานคร 10900",
    bio: "เจ้าหน้าที่ฝ่ายจัดเก็บข้อมูลและรายงานสถานการณ์ภัยพิบัติ",
    profileImage: "/images/people/somchai.png",
  },
  // ข้อมูลผู้ใช้ ID 2 (อัญญารินทร์ โรจน์วัฒนา)
  {
    id: 2,
    email: "opm@gmail.com",
    password: "123456",
    name: "นางสาวอัญญารินทร์ โรจน์วัฒนา",
    prefix: "นางสาว", // <<< เพิ่มค่า prefix
    firstName: "อัญญารินทร์",
    lastName: "โรจน์วัฒนา",
    nationalId: "2-3456-78901-23-4",
    dateOfBirth: "1990-05-20",
    phoneNumber: "082-567-8901",
    agency: "สำนักงานปลัดสำนักนายกรัฐมนตรี",
    department: "กองยุทธศาสตร์และแผนงาน",
    position: "นักวิเคราะห์นโยบายและแผน",
    role: "OPM",
    address: "123/4 ถนนสุขุมวิท แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
    bio: "วิเคราะห์และจัดทำแผนยุทธศาสตร์ระดับชาติ ประสานงานกับหน่วยงานที่เกี่ยวข้อง",
    profileImage: "/images/people/annyarin.png",
  },
  // ข้อมูลผู้ใช้ ID 3 (กวินทร์ ประไพโรจน์)
  {
    id: 3,
    email: "it@gmail.com",
    password: "123456",
    name: "นายกวินทร์ ประไพโรจน์",
    prefix: "นาย", // <<< เพิ่มค่า prefix
    firstName: "กวินทร์",
    lastName: "ประไพโรจน์",
    nationalId: "3-4567-89012-34-5",
    dateOfBirth: "1988-11-03",
    phoneNumber: "083-901-2345",
    agency: "สำนักงานพัฒนารัฐบาลดิจิทัล",
    department: "ฝ่ายเทคโนโลยีสารสนเทศ",
    position: "นักวิชาการคอมพิวเตอร์",
    role: "IT",
    address: "55/5 อาคาร ABC ถนนแจ้งวัฒนะ แขวงทุ่งสองห้อง เขตหลักสี่ กรุงเทพมหานคร 10210",
    bio: "ดูแลระบบเครือข่ายและความปลอดภัยของข้อมูลสารสนเทศภายในองค์กร",
    profileImage: "/images/people/gavin.png",
  },
  // ข้อมูลผู้ใช้ ID 4 (ณิชาภา พรหมทอง)
  {
    id: 4,
    email: "admin@gmail.com",
    password: "admin123",
    name: "นางสาวณิชาภา พรหมทอง",
    prefix: "นางสาว", // <<< เพิ่มค่า prefix
    firstName: "ณิชาภา",
    lastName: "พรหมทอง",
    nationalId: "4-5678-90123-45-6",
    dateOfBirth: "1985-07-15",
    phoneNumber: "084-345-6789",
    agency: "สำนักงานปลัดสำนักนายกรัฐมนตรี",
    department: "ฝ่ายบริหารระบบและฐานข้อมูล",
    position: "ผู้ดูแลระบบสูงสุด",
    role: "ADMIN",
    address: "47/1 ถนนติวานนท์ ตำบลตลาดขวัญ อำเภอเมืองนนทบุรี จังหวัดนนทบุรี 11000",
    bio: "บริหารจัดการสิทธิ์การเข้าถึงระบบและฐานข้อมูลกลางของหน่วยงาน กำหนดนโยบายความปลอดภัย",
    profileImage: "/images/people/nichapa.png",
  },
];