"use client";
import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "หน้าแรก", href: "/" },
  { label: "ข่าวประกาศ", href: "/news" },
  { label: "บริจาค", href: "/donate" },
  { label: "ติดต่อเรา", href: "/contact-us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-100 shadow-sm fixed top-0 left-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        {/* โลโก้ */}
        <div className="flex items-center space-x-3">
          {/* โลโก้ */}
          <img
            src="/images/logo_new.png"
            alt="โลโก้"
            className="h-10 w-10 object-contain"
          />

          {/* ชื่อระบบ (ไทย + อังกฤษ) */}
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-[#090e54] text-lg">
              ระบบบริหารกองทุนเงินช่วยเหลือผู้ประสบสาธารณภัย สำนักนายกรัฐมนตรี
            </span>
            <span className="text-sm text-gray-600">
              Digital Relief Fund System
            </span>
          </div>
        </div>

        {/* เมนู desktop */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="relative text-[#090e54] hover:text-[#f5ca2f] transition-all duration-300 group"
            >
              <span className="inline-block transform group-hover:-translate-y-1 transition-transform duration-300">
                {item.label}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#f5ca2f] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* burger menu button (mobile) */}
        <button
          className="md:hidden text-[#090e54] text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* เมนู mobile */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-200 shadow-lg">
          <ul className="flex flex-col space-y-4 p-4">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.href}
                  className="block text-[#090e54] hover:text-[#f5ca2f] transition"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
