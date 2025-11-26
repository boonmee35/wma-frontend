"use client";
import React from "react";

export default function Home() {
  console.log("test env", process.env.NEXT_PUBLIC_API_URL)
  return (
    <div className="relative h-screen w-full bg-gray-50 overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <h1 className="text-[6rem] sm:text-[8rem] md:text-[12rem] font-extrabold text-[#003B71] tracking-tighter select-none animate-sink opacity-100">
          หน้าหลัก
        </h1>
      </div>

      {/* 2. LAYER คลื่น (อยู่บนสุด z-50 บังตัวหนังสือแน่นอน) */}
      <div className="absolute bottom-0 left-0 z-50 w-full pointer-events-none">
        <svg
          className="waves"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shapeRendering="auto"
        >
          <defs>
            <path
              id="gentle-wave"
              d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
            />
          </defs>
          <g className="parallax">
            {/* Layer 1: ฟ้าอ่อนใสๆ (มองเห็นตัวหนังสือทะลุได้) */}
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="0"
              fill="rgba(0, 159, 227, 0.3)"
            />
            {/* Layer 2: ฟ้ากลางๆ (เริ่มบัง) */}
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="3"
              fill="rgba(0, 159, 227, 0.5)"
            />
            {/* Layer 3: น้ำเงินเข้มโปร่งแสง (บังเยอะหน่อย) */}
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="5"
              fill="rgba(0, 59, 113, 0.7)"
            />
            {/* Layer 4: น้ำเงินเข้มทึบ (บังมิด) */}
            <use xlinkHref="#gentle-wave" x="48" y="7" fill="#003B71" />
          </g>
        </svg>
      </div>
    </div>
  );
}
