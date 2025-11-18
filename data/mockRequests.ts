/**
 * Type สำหรับรายการความช่วยเหลือแต่ละอย่าง
 * (เช่น ค่าซ่อมแซม, ค่าจัดการศพ)
 */
export type AssistanceType = {
    item: string;
    price: number;
};

/**
 * Type สำหรับข้อมูลผู้ประสบภัยแต่ละคน
 * ซึ่งสอดคล้องกับ personSchema ของคุณ
 */
export type PersonType = {
    name: string;
    surname: string;
    citizenId: string;
    maritalStatus: 'สมรส' | 'โสด' | 'หม้าย' | 'หย่าร้าง';
    religion: 'พุทธ' | 'คริสต์' | 'อิสลาม' | 'อื่นๆ';
    age: number;
    houseRegistration: string;
    currentAddress: string;
    career: string;
    casualty: 'บ้านเรือนเสียหาย' | 'เสียชีวิต' | 'เร่งด่วนจำเป็น';
    income: string; // เก็บเป็น string ตาม schema เดิม
    familyMembers: string;
    assistance: AssistanceType[];
    damage: 'major' | 'minor' | 'whole';
    constructionCost: number;
    beforeAfter: File[];
    houseRegistrationFile: File[];
    citizenCard: File[];
    dailyReport: File[];
    deathCertificate: File[];
    deathRecord: File[];
    marriageCertificate: File[];
    constructionCostFile: File[];
    fireCauseReport: File[];
};

/**
 * Type สำหรับข้อมูลคำร้องแต่ละรายการ
 * ซึ่งเป็นโครงสร้างหลักของแต่ละ object ใน mockRequests
 */
export type RequestType = {
    id: number;
    purpose: string;
    amount: string;
    status: 'ยื่นคำร้องใหม่' | 'เสร็จสิ้น' | 'ไม่อนุมัติ' | 'กำลังดำเนินการ';
    people: PersonType[]; // 👈 Array ของข้อมูลผู้ประสบภัย
};

export const mockRequests = [
    {
        id: 1,
        purpose: "น้ำท่วมจากพายุคาจิกิ",
        amount: "448,000 บาท",
        status: "ยื่นคำร้องใหม่",
        people: [
            {
                name: "สมชาย",
                surname: "รักไทย",
                citizenId: "1234567890123",
                maritalStatus: "สมรส",
                religion: "พุทธ",
                age: 45,
                houseRegistration: "11 หมู่ 2 ต.บางหลวง อ.เมือง จ.ปทุมธานี 12000",
                currentAddress: "11 หมู่ 2 ต.บางหลวง อ.เมือง จ.ปทุมธานี 12000",
                career: "เกษตรกร",
                casualty: "บ้านเรือนเสียหาย",
                income: "15000",
                familyMembers: "อาศัยอยู่กับภรรยาและบุตร 2 คน",
                assistance: [
                    { item: "ค่าซ่อมแซมโครงสร้างบ้าน", price: 250000 },
                    { item: "ค่าซ่อมแซมหลังคาและฝ้าเพดาน", price: 150000 }
                ],
                damage: "major",
                constructionCost: 30000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
            {
                name: "มาลี",
                surname: "ใจดี",
                citizenId: "9876543210987",
                maritalStatus: "หม้าย",
                religion: "พุทธ",
                age: 68,
                houseRegistration: "12 หมู่ 2 ต.บางหลวง อ.เมือง จ.ปทุมธานี 12000",
                currentAddress: "12 หมู่ 2 ต.บางหลวง อ.เมือง จ.ปทุมธานี 12000",
                career: "ไม่ได้ประกอบอาชีพ",
                casualty: "บ้านเรือนเสียหาย",
                income: "2000",
                familyMembers: "อาศัยอยู่คนเดียว",
                assistance: [
                    { item: "ค่าซ่อมแซมหลังคา", price: 30000 },
                    { item: "ค่าซ่อมแซมฝาผนังและประตูหน้าต่าง", price: 18000 }
                ],
                damage: "minor",
                constructionCost: 15000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
        ]
    },
    {
        id: 2,
        purpose: "ไฟไหม้บ้านเรือนในชุมชน",
        amount: "200,000 บาท",
        status: "เสร็จสิ้น",
        people: [
            {
                name: "สมศรี",
                surname: "มีสุข",
                citizenId: "2345678901234",
                maritalStatus: "โสด",
                religion: "พุทธ",
                age: 38,
                houseRegistration: "22 ซ.เจริญกรุง 10 ถ.เจริญกรุง แขวงบางรัก เขตบางรัก กรุงเทพมหานคร 10500",
                currentAddress: "22 ซ.เจริญกรุง 10 ถ.เจริญกรุง แขวงบางรัก เขตบางรัก กรุงเทพมหานคร 10500",
                career: "ค้าขาย",
                casualty: "บ้านเรือนเสียหาย",
                income: "12000",
                familyMembers: "อาศัยอยู่กับมารดา",
                assistance: [
                    { item: "ค่าสร้างโครงสร้างบ้านใหม่", price: 120000 },
                    { item: "ค่าวัสดุก่อสร้าง", price: 80000 }
                ],
                damage: "whole",
                constructionCost: 150000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
        ]
    },
    {
        id: 3,
        purpose: "แผ่นดินไหวส่งผลให้บ้านแตกร้าว",
        amount: "1,000,000 บาท",
        status: "ไม่อนุมัติ",
        people: [
            {
                name: "วิชัย",
                surname: "แข็งแกร่ง",
                citizenId: "3456789012345",
                maritalStatus: "สมรส",
                religion: "พุทธ",
                age: 50,
                houseRegistration: "123 หมู่ 4 ต.นางแล อ.เมือง จ.เชียงราย 57100",
                currentAddress: "123 หมู่ 4 ต.นางแล อ.เมือง จ.เชียงราย 57100",
                career: "รับเหมาก่อสร้าง",
                casualty: "บ้านเรือนเสียหาย",
                income: "40000",
                familyMembers: "ครอบครัว 4 คน",
                assistance: [
                    { item: "ค่าประเมินความเสียหาย", price: 300000 },
                    { item: "ค่าซ่อมแซมโครงสร้างและฐานราก", price: 500000 },
                    { item: "ค่าซ่อมแซมผนังที่แตกร้าว", price: 200000 }
                ],
                damage: "major",
                constructionCost: 85000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
        ]
    },
    {
        id: 4,
        purpose: "พายุฤดูร้อนถล่มหลังคาบ้านพัง",
        amount: "350,000 บาท",
        status: "เสร็จสิ้น",
        people: [
            {
                name: "ปิติ",
                surname: "ยินดี",
                citizenId: "4567890123456",
                maritalStatus: "สมรส",
                religion: "พุทธ",
                age: 51,
                houseRegistration: "44 หมู่ 5 ต.ช้างเผือก อ.เมือง จ.เชียงใหม่ 50300",
                currentAddress: "44 หมู่ 5 ต.ช้างเผือก อ.เมือง จ.เชียงใหม่ 50300",
                career: "พนักงานบริษัท",
                casualty: "บ้านเรือนเสียหาย",
                income: "25000",
                familyMembers: "มีภรรยา 1 คน",
                assistance: [
                    { item: "ค่าซ่อมแซมหลังคาและโครงหลังคา", price: 200000 },
                    { item: "ค่าซ่อมแซมฝ้าเพดานและฉาบทาสี", price: 150000 }
                ],
                damage: "minor",
                constructionCost: 45000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
        ]
    },
    {
        id: 5,
        purpose: "ดินสไลด์หลังฝนตกหนัก",
        amount: "720,000 บาท",
        status: "ยื่นคำร้องใหม่",
        people: [
            {
                name: "วีระ",
                surname: "กล้าหาญ",
                citizenId: "5678901234567",
                maritalStatus: "หย่าร้าง",
                religion: "คริสต์",
                age: 48,
                houseRegistration: "55 หมู่ 1 ต.แม่แรม อ.แม่ริม จ.เชียงใหม่ 50180",
                currentAddress: "55 หมู่ 1 ต.แม่แรม อ.แม่ริม จ.เชียงใหม่ 50180",
                career: "ทำธุรกิจส่วนตัว (ร้านอาหาร)",
                casualty: "บ้านเรือนเสียหาย",
                income: "30000",
                familyMembers: "อาศัยอยู่กับบุตร 1 คน",
                assistance: [
                    { item: "ค่าซ่อมแซมโครงสร้างบ้านและฐานราก", price: 450000 },
                    { item: "ค่าเสริมแรงโครงสร้างและป้องกันดินสไลด์", price: 270000 }
                ],
                damage: "major",
                constructionCost: 120000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            }
        ]
    },
    {
        id: 6,
        purpose: "ภัยแล้งกระทบพื้นที่เกษตร",
        amount: "0 บาท",
        status: "เสร็จสิ้น",
        people: [
            {
                name: "บุญมา",
                surname: "ทำนา",
                citizenId: "6789012345678",
                maritalStatus: "สมรส",
                religion: "พุทธ",
                age: 55,
                houseRegistration: "66 ต.หนองสาหร่าย อ.ดอนเจดีย์ จ.สุพรรณบุรี 72170",
                currentAddress: "66 ต.หนองสาหร่าย อ.ดอนเจดีย์ จ.สุพรรณบุรี 72170",
                career: "เกษตรกร",
                casualty: "เร่งด่วนจำเป็น",
                income: "8000",
                familyMembers: "ครอบครัว 5 คน",
                assistance: [],
                damage: "minor",
                constructionCost: 0,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            }
        ]
    },
    {
        id: 7,
        purpose: "ไฟป่าลุกลามใกล้ชุมชน ต้องอพยพ",
        amount: "0 บาท",
        status: "เสร็จสิ้น",
        people: [
            {
                name: "อำนาจ",
                surname: "เจริญพร",
                citizenId: "7890123456789",
                maritalStatus: "สมรส",
                religion: "พุทธ",
                age: 42,
                houseRegistration: "77 หมู่บ้านป่าแหวะ ต.สุเทพ อ.เมือง จ.เชียงใหม่ 50200",
                currentAddress: "ศูนย์อพยพชั่วคราวเทศบาลตำบลสุเทพ",
                career: "พนักงานโรงงาน",
                casualty: "เร่งด่วนจำเป็น",
                income: "18000",
                familyMembers: "ภรรยาและบุตร 1 คน",
                assistance: [],
                damage: "minor",
                constructionCost: 0,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            }
        ]
    },
    {
        id: 8,
        purpose: "น้ำป่าไหลหลากเข้าท่วมร้านค้า",
        amount: "550,000 บาท",
        status: "ยื่นคำร้องใหม่",
        people: [
            {
                name: "สุชาดา",
                surname: "ค้าขายดี",
                citizenId: "8901234567890",
                maritalStatus: "โสด",
                religion: "พุทธ",
                age: 39,
                houseRegistration: "88 ตลาดเทศบาล ต.ในเมือง อ.เมือง จ.น่าน 55000",
                currentAddress: "88 ตลาดเทศบาล ต.ในเมือง อ.เมือง จ.น่าน 55000",
                career: "เจ้าของร้านค้า",
                casualty: "บ้านเรือนเสียหาย",
                income: "22000",
                familyMembers: "อาศัยกับน้องสาว",
                assistance: [
                    { item: "ค่าซ่อมแซมร้านค้าและโครงสร้าง", price: 350000 },
                    { item: "ค่าซ่อมแซมพื้นและระบบไฟฟ้า", price: 200000 }
                ],
                damage: "minor",
                constructionCost: 10000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            }
        ]
    },
    {
        id: 9,
        purpose: "อุบัติเหตุจากพายุฝนฟ้าคะนอง มีผู้เสียชีวิต",
        amount: "450,000 บาท",
        status: "กำลังดำเนินการ",
        people: [
            {
                name: "ชาติชาย",
                surname: "ผู้กล้า",
                citizenId: "9012345678901",
                maritalStatus: "สมรส",
                religion: "พุทธ",
                age: 41,
                houseRegistration: "99 ต.บางม่วง อ.บางใหญ่ จ.นนทบุรี 11140",
                currentAddress: "99 ต.บางม่วง อ.บางใหญ่ จ.นนทบุรี 11140",
                career: "พนักงานขับรถ",
                casualty: "เสียชีวิต",
                income: "16000",
                familyMembers: "เป็นหัวหน้าครอบครัว มีบุตร 2 คน",
                assistance: [
                    { item: "เงินสงเคราะห์ครอบครัวผู้เสียชีวิต", price: 100000 },
                    { item: "ค่าจัดการศพและพิธีศพ", price: 50000 }
                ],
                damage: "minor",
                constructionCost: 0,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
            {
                name: "สมหญิง",
                surname: "ใจงาม",
                citizenId: "9123456789012",
                maritalStatus: "สมรส",
                religion: "พุทธ",
                age: 38,
                houseRegistration: "100 ต.บางม่วง อ.บางใหญ่ จ.นนทบุรี 11140",
                currentAddress: "100 ต.บางม่วง อ.บางใหญ่ จ.นนทบุรี 11140",
                career: "แม่บ้าน",
                casualty: "เสียชีวิต",
                income: "0",
                familyMembers: "ภรรยาของชาติชาย มีบุตร 2 คน",
                assistance: [
                    { item: "เงินสงเคราะห์ครอบครัวผู้เสียชีวิต", price: 100000 },
                    { item: "ค่าจัดการศพและพิธีศพ", price: 50000 }
                ],
                damage: "minor",
                constructionCost: 0,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
            {
                name: "วิไล",
                surname: "รุ่งเรือง",
                citizenId: "9234567890123",
                maritalStatus: "โสด",
                religion: "พุทธ",
                age: 29,
                houseRegistration: "101 ต.บางม่วง อ.บางใหญ่ จ.นนทบุรี 11140",
                currentAddress: "101 ต.บางม่วง อ.บางใหญ่ จ.นนทบุรี 11140",
                career: "พนักงานโรงงาน",
                casualty: "เสียชีวิต",
                income: "14000",
                familyMembers: "อาศัยอยู่กับพ่อแม่",
                assistance: [
                    { item: "เงินสงเคราะห์ครอบครัวผู้เสียชีวิต", price: 100000 },
                    { item: "ค่าจัดการศพและพิธีศพ", price: 50000 }
                ],
                damage: "minor",
                constructionCost: 0,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            }
        ]
    },
    {
        id: 10,
        purpose: "บ้านพักผู้สูงอายุได้รับความเสียหายจากลมแรง",
        amount: "800,000 บาท",
        status: "เสร็จสิ้น",
        people: [
            {
                name: "ประนอม",
                surname: "ยืนยง",
                citizenId: "1023456789012",
                maritalStatus: "หม้าย",
                religion: "พุทธ",
                age: 78,
                houseRegistration: "10/1 บ้านพักคนชรา ต.ตลาดขวัญ อ.เมือง จ.นนทบุรี 11000",
                currentAddress: "10/1 บ้านพักคนชรา ต.ตลาดขวัญ อ.เมือง จ.นนทบุรี 11000",
                career: "ไม่ได้ประกอบอาชีพ",
                casualty: "บ้านเรือนเสียหาย",
                income: "3000",
                familyMembers: "ไม่มี",
                assistance: [
                    { item: "ค่าซ่อมแซมห้องพัก", price: 200000 },
                    { item: "ค่าซ่อมแซมส่วนกลางและระเบียง", price: 200000 }
                ],
                damage: "major",
                constructionCost: 12000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            },
            {
                name: "ทองดี",
                surname: "อายุยืน",
                citizenId: "2034567890123",
                maritalStatus: "หม้าย",
                religion: "พุทธ",
                age: 82,
                houseRegistration: "10/2 บ้านพักคนชรา ต.ตลาดขวัญ อ.เมือง จ.นนทบุรี 11000",
                currentAddress: "10/2 บ้านพักคนชรา ต.ตลาดขวัญ อ.เมือง จ.นนทบุรี 11000",
                career: "ไม่ได้ประกอบอาชีพ",
                casualty: "บ้านเรือนเสียหาย",
                income: "3000",
                familyMembers: "ไม่มี",
                assistance: [
                    { item: "ค่าซ่อมแซมหลังคาและโครงหลังคา", price: 250000 },
                    { item: "ค่าซ่อมแซมสิ่งอำนวยความสะดวกและราวจับ", price: 150000 }
                ],
                damage: "major",
                constructionCost: 25000,
                beforeAfter: [], houseRegistrationFile: [], citizenCard: [], dailyReport: [],
                deathCertificate: [], deathRecord: [], marriageCertificate: [],
                constructionCostFile: [], fireCauseReport: [],
            }
        ]
    },
];