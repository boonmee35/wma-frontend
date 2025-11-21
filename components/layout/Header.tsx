"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CgProfile } from "react-icons/cg";
import { FaBars, FaSignOutAlt, FaUser } from "react-icons/fa";
import { useSidebar } from "@/context/SidebarContext";
import NotificationDropdown from "./NotificationDropdown";

const Header = () => {
  const pathname = usePathname();
  const { toggleMobileMenu, toggleCollapse } = useSidebar();
  const router = useRouter();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      // profile: 'user-profile.jpeg',
      message:
        '<strong class="text-sm mr-1">สัญญาประกาศ เลขที่ PRJ001</strong>จะครบกำหนดส่งมอบงานในวันที่ 12 มี.ค. 2568',
      time: "45 min ago",
    },
    {
      id: 2,
      // profile: 'profile-34.jpeg',
      message:
        '<strong class="text-sm mr-1">สัญญาประกาศ เลขที่ PRJ002</strong>จะครบกำหนดส่งมอบงานในวันที่ 19 ธ.ค. 2567',
      time: "9h Ago",
    },
    {
      id: 3,
      // profile: 'profile-16.jpeg',
      message:
        '<strong class="text-sm mr-1">สัญญาประกาศ เลขที่ PRJ003</strong>สัญญาถูกยกเลิก',
      time: "9h Ago",
    },
  ]);

  const removeNotification = (value: number) => {
    setNotifications(notifications.filter((user) => user.id !== value));
  };

  const handleSignOut = async () => {
    try {
      const logout = await fetch("/api/auth/logout", {
        method: "GET",
      });
      if (!logout.ok) {
        //console.error("failed to log out");
      }
      const res = await logout.json();
      if (res.status === 200) {
        router.push("/auth/login");
      } else {
        //console.error("failed to log out");
      }
    } catch (err) {
      //console.error("failed to sign out");
    }
    router.push("/auth/login");
  };

  const [infoData, setDataInfo] = useState<any | null>();

  // Profile Dropdown State
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="z-40">
      <div className="shadow-sm">
        <div className="relative flex w-full items-center border-b border-gray-200 bg-white px-5 py-2.5 text-gray-600">
          {/* Hamburger Menu Button */}
          <button
            type="button"
            className="collapse-icon flex flex-none rounded-full p-2 hover:bg-gray-100 ltr:mr-2 rtl:ml-2"
            onClick={() => {
              // On mobile, it toggles the mobile menu. On desktop, it toggles the collapse state.
              if (window.innerWidth < 1024) {
                toggleMobileMenu();
              } else {
                toggleCollapse();
              }
            }}
          >
            <FaBars className="h-5 w-5" />
          </button>
          <div className="horizontal-logo hidden items-center justify-between ltr:mr-2 rtl:ml-2 lg:hidden">
            <Link href="/" className="main-logo flex shrink-0 items-center">
              <Image
                width={100}
                height={100}
                src="/assets/images/app/logo_ieat.svg"
                alt="logo"
              />
            </Link>
          </div>

          <div className="flex items-center space-x-1.5 ltr:ml-auto rtl:mr-auto rtl:space-x-reverse sm:flex-1 ltr:sm:ml-0 sm:rtl:mr-0 lg:space-x-2">
            <div className="sm:ltr:mr-auto sm:rtl:ml-auto"></div>

            <NotificationDropdown
              notifications={notifications}
              removeNotification={removeNotification}
            />

            <div className="dropdown flex shrink-0" ref={profileDropdownRef}>
              <button
                type="button"
                className="relative group block rounded-full p-1 hover:bg-gray-100"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <CgProfile className="h-9 w-9 " />
              </button>

              {isProfileOpen && (
                <ul className="absolute top-full z-10 w-[250px] rounded-xl border border-gray-100 bg-white p-2 font-semibold text-gray-700 shadow-xl ltr:right-0 rtl:left-0">
                  <li>
                    <div className="flex items-center border-b border-gray-100 px-3 py-3">
                      <CgProfile className="h-10 w-10 shrink-0" />
                      <div className="truncate ltr:pl-3 rtl:pr-3">
                        <h4 className="truncate text-base font-bold text-gray-800">
                          {infoData?.fname} {infoData?.sname}
                        </h4>
                        <p className="truncate text-xs text-gray-500">
                          {infoData?.uemail}
                        </p>
                      </div>
                    </div>
                  </li>
                  <li className="px-1 pt-2">
                    <Link
                      href="/user/profile"
                      className={`flex w-full items-center rounded-lg px-3 py-2.5 text-sm transition-colors duration-200 ${
                        pathname === "/user/profile"
                          ? "bg-[#003B71] text-white"
                          : "hover:bg-sky-50 hover:text-[#009FE3]"
                      }`}
                    >
                      <FaUser className="h-4 w-4 shrink-0 ltr:mr-2 rtl:ml-2" />
                      โปรไฟล์
                    </Link>
                  </li>
                  <li className="px-1 pb-1">
                    <button
                      onClick={handleSignOut}
                      className="flex w-full items-center rounded-lg px-3 py-2.5 text-sm text-red-500 transition-colors duration-200 hover:bg-red-50"
                    >
                      <FaSignOutAlt className="h-4 w-4 shrink-0 ltr:mr-2 rtl:ml-2" />
                      ออกจากระบบ
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
