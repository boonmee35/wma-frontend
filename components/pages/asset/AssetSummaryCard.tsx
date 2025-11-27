import React from "react";
import { Asset } from "@/data/mockAsset";

interface AssetSummaryCardProps {
  asset?: Asset;
}

export default function AssetSummaryCard({ asset }: AssetSummaryCardProps) {
  if (!asset) return null;

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center">
      {/* รูปภาพจำลอง (Placeholder) */}
      <div className="w-full md:w-24 h-24 bg-slate-100 rounded-md flex items-center justify-center text-slate-400 flex-shrink-0">
        <span className="text-xs">No Image</span>
      </div>

      <div className="flex-1 space-y-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-lg text-slate-800">{asset.name}</h4>
            <p className="text-sm text-slate-500">รหัสทรัพย์สิน: <span className="font-mono text-slate-700">{asset.id}</span></p>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
            asset.status === 'ปกติ' ? 'bg-green-50 text-green-700 border-green-200' :
            asset.status === 'ชำรุด' ? 'bg-red-50 text-red-700 border-red-200' :
            'bg-yellow-50 text-yellow-700 border-yellow-200'
          }`}>
            {asset.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 text-sm mt-2">
          <p className="text-slate-600">
            <span className="font-medium text-slate-800">หมวดหมู่:</span> {asset.category}
          </p>
          <p className="text-slate-600">
             <span className="font-medium text-slate-800">หน่วยงาน:</span> {asset.department}
          </p>
          <p className="text-slate-600">
             <span className="font-medium text-slate-800">สถานที่ตั้ง:</span> {asset.location || "-"}
          </p>
          <p className="text-slate-600">
             <span className="font-medium text-slate-800">ราคา:</span> {asset.value?.toLocaleString()} บาท
          </p>
        </div>
      </div>
    </div>
  );
}