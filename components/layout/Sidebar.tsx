"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import { usePathname } from "next/navigation";
import * as Icons from "react-icons/fa";
import { FaInfo, FaChevronDown, FaChevronRight } from "react-icons/fa";
import { mockMenus } from "@/data/mockSidebar";
import { useSidebar } from "@/context/SidebarContext";

interface LinkType {
  label: string;
  href: string | null;
}

interface SidebarSectionProps {
  title: string;
  icon: React.ReactNode;
  links: LinkType[];
  currentMenu: string;
  toggleMenu: (value: string) => void;
  menuKey: string;
}

const SidebarSection: React.FC<SidebarSectionProps> = ({
  title,
  icon,
  links,
  currentMenu,
  toggleMenu,
  menuKey,
}) => {
  const pathname = usePathname();
  const { isCollapsed } = useSidebar();
  const isExpanded = currentMenu === menuKey;

  const isChildActive = links.some((link) =>
    link.href
      ? pathname === link.href || pathname.startsWith(link.href + "/")
      : false
  );

  return (
    // ปรับ mb-3 เพื่อให้แต่ละก้อนห่างกันเหมือนในรูปตัวอย่าง
    <li className="mb-3 px-3">
      <div
        role="button"
        tabIndex={0}
        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 font-bold transition-all duration-300 shadow-sm ${
          isExpanded || isChildActive
            ? "bg-[#003B71] text-white shadow-md" // Active: สีน้ำเงินเข้ม #003B71
            : "bg-[#E6F5FC] text-[#003B71] hover:bg-[#CDEFFC]" // Inactive: พื้นหลังฟ้าอ่อน (โทนเดียวกับ 009FE3)
        }`}
        onClick={() => toggleMenu(menuKey)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleMenu(menuKey);
          }
        }}
      >
        <div className="flex items-center">
          <span
            className={`text-lg transition-colors duration-300 ${
              isExpanded || isChildActive ? "text-white" : "text-[#009FE3]" // Icon: ถ้าไม่เลือกใช้ #009FE3
            }`}
          >
            {icon}
          </span>
          <span
            className={`ml-3 text-sm tracking-wide transition-all duration-300 ${
              isCollapsed ? "lg:opacity-0 lg:w-0" : ""
            }`}
          >
            {title}
          </span>
        </div>
        {links.length > 0 && !isCollapsed && (
          <span
            className={`text-xs transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
          >
            <FaChevronDown />
          </span>
        )}
      </div>

      {/* ส่วน Submenu */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul
          className={`mt-1 space-y-1 rounded-xl py-2 pr-2 transition-all duration-300 ${
            isCollapsed ? "lg:pl-4" : "pl-4"
          }`}
        >
          {links.map((link, index) => {
            const isLinkActive = link.href
              ? pathname === link.href || pathname.startsWith(link.href + "/")
              : false;
            return (
              <li key={index} className="text-sm">
                {link.href && link.href.startsWith("/api/") ? (
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center rounded-lg px-4 py-2.5 text-gray-500 transition-colors hover:bg-sky-50 hover:text-[#003B71]"
                  >
                    <span className="mr-3 text-xs text-[#009FE3]">●</span>{" "}
                    {link.label}
                  </Link>
                ) : (
                  <Link
                    href={link.href || "#"}
                    prefetch={false}
                    className={`flex items-center rounded-lg px-4 py-2.5 transition-all duration-200 ${
                      isLinkActive
                        ? "bg-sky-50 font-bold text-[#003B71]"
                        : "text-gray-500 hover:bg-sky-50 hover:text-[#003B71]"
                    }`}
                  >
                    <span
                      className={`mr-3 text-[10px] transition-colors ${
                        isLinkActive ? "text-[#009FE3]" : "text-gray-300"
                      }`}
                    >
                      <FaChevronRight />
                    </span>
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
};

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { isCollapsed, toggleCollapse, isMobileMenuOpen, toggleMobileMenu } =
    useSidebar();
  const [currentMenu, setCurrentMenu] = useState<string>("");

  const menuAll = useMemo(() => {
    const groups = mockMenus.filter((item) => item.type === "GROUP");
    const menus = mockMenus.filter((item) => item.type === "MENU");

    return groups.map((group) => {
      const subItems = menus
        .filter((menu) => menu.groupCode === group.code)
        .map((menu) => ({
          label: menu.label,
          href: menu.href,
        }));

      return {
        task_code: group.code,
        label: group.label,
        icon: group.icon,
        sub_item: subItems,
      };
    });
  }, []);

  useEffect(() => {
    if (!menuAll || menuAll.length === 0) return;

    const section = menuAll.find((item) =>
      item.sub_item?.some((link: LinkType) =>
        link.href ? pathname.startsWith(link.href) : false
      )
    );

    if (section) {
      setCurrentMenu(section.task_code);
    }
  }, [pathname, menuAll]);

  const toggleMenu = (value: string) => {
    setCurrentMenu((prev) => (prev === value ? "" : value));
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={toggleMobileMenu}
      ></div>

      <nav
        className={`sidebar fixed inset-y-0 left-0 z-50 flex h-screen w-[290px] flex-col bg-white shadow-xl transition-transform duration-300 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "lg:-translate-x-full" : "lg:translate-x-0"}`}
      >
        <div
          className={`z-10 flex shrink-0 items-center justify-center bg-[#003B71] px-6 py-6 shadow-md transition-all duration-300`}
        >
          <Link
            href="/"
            className="flex items-center justify-center transition-opacity hover:opacity-90"
          >
            {/* ตรวจสอบ path ของรูปภาพอีกครั้งหากรูปไม่ขึ้น */}
            <Image
              width={140}
              height={40} // Assuming a height, adjust if necessary
              src="/assets/images/wma.png"
              alt="WMA Logo"
              className="object-contain"
            />
          </Link>
        </div>

        <div className="flex-1 overflow-hidden bg-white">
          <PerfectScrollbar
            options={{ suppressScrollX: true, wheelPropagation: false }}
            className="h-full px-2 py-6" // เพิ่ม padding บนล่างเล็กน้อย
          >
            <ul className="space-y-1 pb-20">
              {menuAll.map((item, index) => {
                const IconComponent =
                  item.icon && Icons[item.icon as keyof typeof Icons]
                    ? Icons[item.icon as keyof typeof Icons]
                    : FaInfo;

                if (item?.label !== "สถิติ") {
                  return (
                    <SidebarSection
                      key={item.task_code || index}
                      title={item.label}
                      icon={<IconComponent />}
                      menuKey={item.task_code}
                      currentMenu={currentMenu}
                      toggleMenu={toggleMenu}
                      links={item.sub_item}
                    />
                  );
                }
                return null;
              })}
            </ul>
          </PerfectScrollbar>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
