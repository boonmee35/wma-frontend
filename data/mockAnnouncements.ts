export type Announcement = {
  id: string; // ANN-68-001
  prId: string; // PR-68-001
  torId: string;

  // General Info (Auto-fill from PR)
  projectName: string;
  method: string;
  budget: number;
  medianPrice: number;

  // Announcement Details
  announcementNo: string;
  announcementDate: string; // YYYY-MM-DD
  documentPrice: number;

  // Schedule (Timeline)
  distributeStartDate: string; // YYYY-MM-DD
  distributeEndDate: string; // YYYY-MM-DD
  questionEndDate: string; // YYYY-MM-DD
  answerDate: string; // YYYY-MM-DD
  submissionDate: string; // YYYY-MM-DD
  submissionTime: string; // HH:mm
  submissionTimeEnd: string; // HH:mm
  openingDate: string; // YYYY-MM-DD

  // Bid Bond
  bidBondPercent: number;
  bidBondAmount: number;

  attachments?: any[];
  status: "draft" | "published" | "cancelled";
};

export const mockAnnouncements: Announcement[] = [
  {
    id: "ANN-68-001",
    prId: "PR-68-001",
    torId: "TOR-68-002",
    projectName: "จัดซื้อเครื่องคอมพิวเตอร์แม่ข่าย (Server) จำนวน 2 ชุด",
    method: "e-Bidding",
    budget: 2800000,
    medianPrice: 2800000,
    announcementNo: "15/2568",
    announcementDate: "2024-12-01",
    documentPrice: 500,
    distributeStartDate: "2024-12-02",
    distributeEndDate: "2024-12-10",
    questionEndDate: "2024-12-12",
    answerDate: "2024-12-14",
    submissionDate: "2024-12-20",
    submissionTime: "08:30",
    submissionTimeEnd: "16:30",
    openingDate: "2024-12-21",
    bidBondPercent: 5,
    bidBondAmount: 140000,
    status: "published",
  },
  {
    id: "ANN-68-002",
    prId: "PR-68-002",
    torId: "TOR-68-003",
    projectName: "จัดซื้อวัสดุสำนักงานสำหรับไตรมาส 1/2568",
    method: "e-Bidding",
    budget: 1200000,
    medianPrice: 1180000,
    announcementNo: "18/2568",
    announcementDate: "2024-12-05",
    documentPrice: 0,
    distributeStartDate: "2024-12-06",
    distributeEndDate: "2024-12-16",
    questionEndDate: "2024-12-18",
    answerDate: "2024-12-20",
    submissionDate: "2024-12-25",
    submissionTime: "08:30",
    submissionTimeEnd: "16:30",
    openingDate: "2024-12-26",
    bidBondPercent: 5,
    bidBondAmount: 60000,
    status: "draft",
  },
];

export const getAnnouncementById = (id: string) => {
  return mockAnnouncements.find((ann) => ann.id === id);
};