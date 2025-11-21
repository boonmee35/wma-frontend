"use client";
import React, { useState } from "react";
import PageContentLayout from "@/components/layout/PageContentLayout";
import ActionButton from "@/components/buttons/ActionBtn";
import {
  PieChart,
  BarChart3,
  Clock,
  Coins,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Download,
  ChevronDown,
  Activity,
} from "lucide-react";

export default function ProjectAnalyticsDashboard() {
  // --- 1. State สำหรับ Selector ---
  type ViewMode = "budget" | "time";
  const [viewMode, setViewMode] = useState<ViewMode>("budget");

  // --- 2. Data Source (อ้างอิง TOR) ---
  const projectInfo = {
    totalBudget: 3000000,
    totalDays: 300,
  };

  const installments = [
    {
      id: 1,
      name: "งวดที่ 1",
      budget: 300000,
      days: 30,
      status: "completed",
      desc: "แผนงานโครงการ",
    },
    {
      id: 2,
      name: "งวดที่ 2",
      budget: 600000,
      days: 90,
      status: "completed",
      desc: "Reports & Design",
    },
    {
      id: 3,
      name: "งวดที่ 3",
      budget: 600000,
      days: 120,
      status: "active",
      desc: "Install & Test",
    },
    {
      id: 4,
      name: "งวดที่ 4",
      budget: 750000,
      days: 30,
      status: "pending",
      desc: "UAT & Training",
    },
    {
      id: 5,
      name: "งวดที่ 5",
      budget: 750000,
      days: 30,
      status: "pending",
      desc: "Go Live",
    },
  ];

  // --- 3. Calculation Logic ---
  const currentProgress = installments.reduce((acc, item) => {
    const val = viewMode === "budget" ? item.budget : item.days;
    if (item.status === "completed") return acc + val;
    if (item.status === "active") return acc + val * 0.5;
    return acc;
  }, 0);

  const totalValue =
    viewMode === "budget" ? projectInfo.totalBudget : projectInfo.totalDays;
  const percentProgress = (currentProgress / totalValue) * 100;
  const remainingValue = totalValue - currentProgress;

  const maxBarValue = Math.max(
    ...installments.map((i) => (viewMode === "budget" ? i.budget : i.days))
  );

  // Helper Functions
  const formatValue = (val: number) => {
    return viewMode === "budget" ? `${val.toLocaleString()} บ.` : `${val} วัน`;
  };

  const getBarColor = (status: string) => {
    if (status === "completed") return "bg-emerald-500";
    if (status === "active") return "bg-[#003B71]";
    return "bg-slate-200";
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      <PageContentLayout
        title="วิเคราะห์ผลการดำเนินงาน (Project Analytics)"
        actions={
          <div className="flex gap-3">
            <div className="relative">
              <select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value as ViewMode)}
                className="appearance-none pl-10 pr-10 py-2 bg-white border border-blue-200 rounded-lg shadow-sm text-[#003B71] font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="budget">มุมมอง: งบประมาณ (Financial)</option>
                <option value="time">มุมมอง: ระยะเวลา (Timeline)</option>
              </select>
              <div className="absolute left-3 top-2.5 text-[#003B71]">
                {viewMode === "budget" ? (
                  <Coins size={18} />
                ) : (
                  <Clock size={18} />
                )}
              </div>
              <div className="absolute right-3 top-3 text-[#003B71] pointer-events-none">
                <ChevronDown size={14} />
              </div>
            </div>

            <ActionButton variant="secondary" icon={<Download size={16} />}>
              Export
            </ActionButton>
          </div>
        }
      >
        {/* --- 1. Dashboard Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div
              className={`absolute right-0 top-0 w-20 h-20 rounded-bl-full opacity-10 ${
                viewMode === "budget" ? "bg-blue-600" : "bg-purple-600"
              }`}
            ></div>
            <p className="text-sm text-gray-500 font-medium mb-2">
              {viewMode === "budget"
                ? "งบประมาณโครงการรวม"
                : "ระยะเวลาโครงการรวม"}
            </p>
            <h3
              className={`text-3xl font-bold ${
                viewMode === "budget" ? "text-[#003B71]" : "text-purple-700"
              }`}
            >
              {formatValue(totalValue)}
            </h3>
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <CheckCircle2 size={12} /> อ้างอิง TOR ข้อ{" "}
              {viewMode === "budget" ? "12" : "11"}
            </p>
          </div>

          {/* Progress Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 w-20 h-20 rounded-bl-full opacity-10 bg-emerald-500"></div>
            <p className="text-sm text-gray-500 font-medium mb-2">
              {viewMode === "budget"
                ? "เบิกจ่ายแล้ว (สะสม)"
                : "ระยะเวลาดำเนินการแล้ว"}
            </p>
            <h3 className="text-3xl font-bold text-emerald-600">
              {formatValue(currentProgress)}
            </h3>
            <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3">
              <div
                className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${percentProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Remaining Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 w-20 h-20 rounded-bl-full opacity-10 bg-orange-500"></div>
            <p className="text-sm text-gray-500 font-medium mb-2">
              {viewMode === "budget" ? "งบประมาณคงเหลือ" : "ระยะเวลาคงเหลือ"}
            </p>
            <h3 className="text-3xl font-bold text-orange-500">
              {formatValue(remainingValue)}
            </h3>
            <p className="text-xs text-orange-400 mt-2 font-medium">
              คิดเป็น {100 - Math.round(percentProgress)}% ของทั้งหมด
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- 2. Bar Chart --- */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-8">
              <h4 className="font-bold text-gray-800 flex items-center gap-2">
                <BarChart3 className="text-[#003B71]" size={20} />
                {viewMode === "budget"
                  ? "แผนการเบิกจ่ายรายงวด (Budget Breakdown)"
                  : "ระยะเวลาแต่ละงวดงาน (Timeline Breakdown)"}
              </h4>
            </div>

            {/* Graph Container */}
            <div className="relative h-64 flex items-end justify-between gap-4 px-2">
              {/* Grid Line */}
              <div className="absolute inset-0 flex flex-col justify-between z-0 pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-full border-b border-dashed border-gray-100 h-0"
                  ></div>
                ))}
                <div className="w-full border-b border-gray-200 h-0"></div>
              </div>

              {installments.map((item) => {
                // Logic ความสูงกราฟ
                const val = viewMode === "budget" ? item.budget : item.days;

                // **แก้ไข**: ปรับ Scaling เป็น * 85 เพื่อให้เหลือที่ว่างสำหรับ Label
                const barHeight = (val / maxBarValue) * 85;

                return (
                  // **แก้ไข**: เพิ่ม h-full และ justify-end เพื่อให้แท่งกราฟยืดขึ้นจากด้านล่างได้อย่างถูกต้อง
                  <div
                    key={item.id}
                    className="relative z-10 flex-1 flex flex-col items-center justify-end group h-full"
                  >
                    {/* Tooltip */}
                    <div className="mb-2 opacity-0 group-hover:opacity-100 transition-all absolute -top-10 bg-slate-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-20">
                      {item.desc}: {formatValue(val)}
                    </div>

                    {/* Value Label */}
                    <span
                      className={`text-[10px] font-bold mb-1 transition-colors ${
                        item.status === "active"
                          ? "text-[#003B71]"
                          : "text-gray-400"
                      }`}
                    >
                      {viewMode === "budget" ? val / 1000 + "k" : val + " วัน"}
                    </span>

                    {/* The Bar */}
                    <div
                      className={`w-full max-w-[50px] rounded-t-lg transition-all duration-700 ease-out hover:brightness-110 cursor-pointer ${getBarColor(
                        item.status
                      )}`}
                      style={{ height: `${barHeight}%` }}
                    ></div>

                    {/* Label */}
                    <div className="mt-2 text-center h-8">
                      <p className="text-xs font-bold text-gray-600">
                        {item.name}
                      </p>
                      {item.status === "active" && (
                        <div className="w-1.5 h-1.5 bg-[#003B71] rounded-full mx-auto mt-1 animate-pulse"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* --- 3. Donut Chart --- */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col items-center">
            <h4 className="font-bold text-gray-800 w-full flex items-center gap-2 mb-6">
              <PieChart className="text-[#003B71]" size={20} />
              สัดส่วนความก้าวหน้า
            </h4>

            {/* CSS Donut Chart */}
            <div
              className="relative w-56 h-56 rounded-full shadow-inner transition-all duration-700"
              style={{
                background: `conic-gradient(
                      ${
                        viewMode === "budget" ? "#10b981" : "#9333ea"
                      } ${percentProgress}%, 
                      #f1f5f9 0
                    )`,
              }}
            >
              <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center">
                <span
                  className={`text-4xl font-extrabold transition-colors ${
                    viewMode === "budget"
                      ? "text-emerald-600"
                      : "text-purple-600"
                  }`}
                >
                  {Math.round(percentProgress)}%
                </span>
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wide mt-1">
                  {viewMode === "budget" ? "Disbursed" : "Elapsed"}
                </span>
              </div>
            </div>

            {/* Legend */}
            <div className="w-full mt-8 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      viewMode === "budget" ? "bg-emerald-500" : "bg-purple-500"
                    }`}
                  ></div>
                  <span className="text-gray-600">ดำเนินการแล้ว</span>
                </div>
                <span className="font-bold">
                  {formatValue(currentProgress)}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                  <span className="text-gray-600">คงเหลือ</span>
                </div>
                <span className="font-bold text-slate-400">
                  {formatValue(remainingValue)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* --- 4. S-Curve --- */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mt-8">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-gray-800 flex items-center gap-2">
              <Activity className="text-[#003B71]" size={20} />
              กราฟความก้าวหน้าสะสม (S-Curve Analysis)
            </h4>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-4 h-1 bg-gray-300 rounded"></div> แผนงาน
                (Planned)
              </div>
              <div className="flex items-center gap-1">
                <div className="w-4 h-1 bg-[#003B71] rounded"></div> ผลงานจริง
                (Actual)
              </div>
            </div>
          </div>

          {/* SVG Line Chart */}
          <div className="w-full h-64 relative px-4">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              {[0, 25, 50, 75, 100].reverse().map((val) => (
                <div
                  key={val}
                  className="w-full border-b border-gray-100 h-0 relative"
                >
                  <span className="absolute -left-8 -top-2 text-xs text-gray-400">
                    {val}%
                  </span>
                </div>
              ))}
            </div>

            <svg className="w-full h-full overflow-visible">
              <path
                d="M0,256 C50,250 100,230 200,180 C300,130 400,50 500,20 600,0 800,0 1000,0"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="3"
                strokeDasharray="5,5"
              />
              <path
                d="M0,256 C50,256 100,240 200,200 C300,160 400,140 500,128"
                fill="none"
                stroke="#003B71"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle
                cx="500"
                cy="128"
                r="6"
                fill="#fff"
                stroke="#003B71"
                strokeWidth="3"
              />
              <foreignObject x="460" y="80" width="100" height="50">
                <div className="bg-[#003B71] text-white text-xs p-1 rounded text-center shadow-lg">
                  Progress: {Math.round(percentProgress)}%
                </div>
              </foreignObject>
            </svg>

            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>Start</span>
              <span>งวดที่ 1</span>
              <span>งวดที่ 2</span>
              <span>งวดที่ 3</span>
              <span>งวดที่ 4</span>
              <span>งวดที่ 5</span>
            </div>
          </div>
        </div>
      </PageContentLayout>
    </div>
  );
}
