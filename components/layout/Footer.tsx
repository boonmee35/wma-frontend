"use client";
import React from "react";
import Link from "next/link";
import { Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a1f44] text-white pt-10 pb-6 mt-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* คอลัมน์ 1 : ข้อมูลหน่วยงาน */}
        <div>
          <h3 className="text-lg font-semibold mb-3">
            สำนักงานปลัดสำนักนายกรัฐมนตรี (สปน.)
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed opacity-90">
            ร่วมขับเคลื่อนนโยบายของรัฐบาล สนับสนุนการพัฒนาอย่างยั่งยืน
            และให้บริการประชาชนด้วยความโปร่งใส มีประสิทธิภาพ และทันสมัย.
          </p>

          <div className="mt-4 space-y-2 text-sm text-gray-300">
            <p className="flex items-center gap-2 opacity-90">
              <MapPin size={16} /> ถนนพิษณุโลก เขตดุสิต กรุงเทพมหานคร 10300
            </p>
            <p className="flex items-center gap-2 opacity-90">
              <Phone size={16} /> โทร. 02-283-0000
            </p>
            <p className="flex items-center gap-2 opacity-90">
              <Mail size={16} /> info@opm.go.th
            </p>
          </div>
        </div>

        {/* คอลัมน์ 2 : เมนูเว็บไซต์ */}
        <div>
          <h3 className="text-lg font-semibold mb-3">เมนูเว็บไซต์</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/" className="hover:text-yellow-400 opacity-80 hover:opacity-100 transition">
                หน้าแรก
              </Link>
            </li>
            <li>
              <Link href="/news" className="hover:text-yellow-400 opacity-80 hover:opacity-100 transition">
                ข่าวสาร
              </Link>
            </li>
            <li>
              <Link href="/donate" className="hover:text-yellow-400 opacity-80 hover:opacity-100 transition">
                การบริจาค
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-yellow-400 opacity-80 hover:opacity-100 transition">
                ติดต่อเรา
              </Link>
            </li>
          </ul>
        </div>

        {/* คอลัมน์ 3 : โซเชียลมีเดีย */}
        <div>
          <h3 className="text-lg font-semibold mb-3">ติดตามเรา</h3>
          <div className="flex items-center gap-4 mt-2">
            <Link
              href="https://www.facebook.com/opmthailand"
              target="_blank"
              className="bg-white/10 hover:bg-yellow-400 text-white hover:text-[#0a1f44] p-2 rounded-full transition"
            >
              <Facebook size={18} />
            </Link>
            <Link
              href="https://www.youtube.com/"
              target="_blank"
              className="bg-white/10 hover:bg-yellow-400 text-white hover:text-[#0a1f44] p-2 rounded-full transition"
            >
              <Youtube size={18} />
            </Link>
          </div>

          <p className="text-xs text-gray-400 mt-4 opacity-90">
            © {new Date().getFullYear()} สำนักงานปลัดสำนักนายกรัฐมนตรี  
            สงวนลิขสิทธิ์ทุกประการ.
          </p>
        </div>
      </div>
      {/* เส้นคั่นล่าง + ลิงก์นโยบาย */}
      <div className="container mx-auto mt-8 border-t border-white/20 pt-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 px-6 gap-3">
      
        <p className="opacity-80 text-center md:text-left">
          พัฒนาโดยทีมพัฒนาระบบสารสนเทศ © {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-4 opacity-80">
          <Link
            href="/privacy-policy"
            className="hover:text-yellow-400 transition"
          >
            Privacy Policy
          </Link>
          <span>•</span>
          <Link
            href="/terms"
            className="hover:text-yellow-400 transition"
          >
            Terms of Use
          </Link>
        </div>
      </div>
    </footer>
  );
}
