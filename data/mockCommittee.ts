export interface CommitteeMember {
  name: string;
  position: string;
  role: "chairman" | "member" | "secretary";
}

export interface CommitteeAppointment {
  id: number; // ใช้สำหรับอ้างอิง ควรจะเป็นค่า unique
  projectId: string; // อ้างอิงถึงโครงการ
  orderNo: string;
  orderDate: string;
  committeeMembers: CommitteeMember[];
}

export const mockCommittees: CommitteeAppointment[] = [
  {
    id: 1,
    projectId: "1",
    orderNo: "คก.01/2568",
    orderDate: "2024-11-25",
    committeeMembers: [
      { name: "นายวิชัย ชัยชนะ", position: "ประธานกรรมการตรวจรับพัสดุ", role: "chairman" },
      { name: "นางสาวสมศรี มีสุข", position: "นักวิชาการพัสดุ", role: "member" },
      { name: "นายสมศักดิ์ สามารถ", position: "เจ้าหน้าที่บริหารงานทั่วไป", role: "secretary" },
    ],
  },
  {
    id: 2,
    projectId: "2",
    orderNo: "คก.02/2568",
    orderDate: "2024-10-20",
    committeeMembers: [
      { name: "นายเก่งกาจ กล้าหาญ", position: "ประธานกรรมการ", role: "chairman" },
      { name: "นางสาวงามตา ตาสวย", position: "กรรมการ", role: "member" },
    ],
  },
];

export const getCommitteeById = (id: number) =>
  mockCommittees.find((c) => c.id === id);