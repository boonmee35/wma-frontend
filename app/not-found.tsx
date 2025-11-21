import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-gray-50 text-center overflow-hidden">
      {/* Main Content: Clean, Formal, No Card */}
      <div className="relative z-20 px-4 pb-32">
        <h1 className="text-9xl font-extrabold tracking-tight text-[#003B71] opacity-20 select-none">
          404
        </h1>

        <div className="-mt-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003B71]">
            ไม่พบหน้าที่คุณต้องการ
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-lg mx-auto leading-relaxed">
            ขออภัยในความไม่สะดวก หน้าเว็บไซต์ที่คุณพยายามเข้าถึงอาจถูกลบ
            เปลี่ยนชื่อ หรือไม่มีอยู่จริงในระบบ กรุณาตรวจสอบ URL อีกครั้ง
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-8 py-3 rounded-lg bg-[#009FE3] text-white font-semibold shadow-md transition-all hover:bg-[#003B71] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            กลับสู่หน้าหลัก
          </Link>
        </div>
      </div>

      {/* Smooth SVG Parallax Waves (Colored blue to match WMA theme on gray bg) */}
      <div className="absolute bottom-0 left-0 w-full z-10 leading-0">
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
            {/* Layer 1: Lightest Blue */}
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="0"
              fill="rgba(0, 159, 227, 0.1)"
            />
            {/* Layer 2: Medium Blue */}
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="3"
              fill="rgba(0, 159, 227, 0.2)"
            />
            {/* Layer 3: WMA Dark Blue (Transparent) */}
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="5"
              fill="rgba(0, 59, 113, 0.4)"
            />
            {/* Layer 4: WMA Dark Blue (Solid - Footer base) */}
            <use xlinkHref="#gentle-wave" x="48" y="7" fill="#003B71" />
          </g>
        </svg>
        {/* Solid color block to extend below waves if screen is very tall */}
        <div className="h-4 bg-[#003B71] w-full -mt-px"></div>
      </div>
    </div>
  );
};

export default NotFound;
