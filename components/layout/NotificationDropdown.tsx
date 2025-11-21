"use client";
import { useState, useEffect, useRef } from "react";
import { FaBell, FaInfoCircle, FaTimesCircle } from "react-icons/fa";

interface Notification {
  id: number;
  message: string;
  time: string;
}

interface NotificationDropdownProps {
  notifications: Notification[];
  removeNotification: (id: number) => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({
  notifications,
  removeNotification,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="dropdown shrink-0" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative block rounded-full p-2 hover:bg-gray-100"
      >
        <span>
          <FaBell />
          <span className="absolute top-0 flex h-3 w-3 ltr:right-0 rtl:left-0">
            <span className="absolute -top-[3px] -left-[3px] inline-flex h-full w-full animate-ping rounded-full bg-success/50 opacity-75"></span>
            <span className="relative inline-flex h-[6px] w-[6px] rounded-full bg-success"></span>
          </span>
        </span>
      </button>

      {isOpen && (
        <div className="text-dark absolute top-full z-20 w-[300px] py-0! sm:w-[370px] ltr:right-0 rtl:left-0 rounded-xl border border-gray-100 bg-white shadow-xl">
          <li>
            <div className="flex items-center justify-between px-5 py-3 font-semibold">
              <h4 className="text-lg font-bold text-gray-800">การแจ้งเตือน</h4>
              {notifications.length ? (
                <span className="badge bg-[#003B71] text-white text-sm rounded-2xl px-2 py-1">
                  {notifications.length} ข้อความใหม่
                </span>
              ) : null}
            </div>
          </li>
          <ul className="max-h-[350px] overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <li
                  key={notification.id}
                  className="border-t border-gray-100 transition-colors duration-200 hover:bg-gray-50"
                >
                  <div className="group flex items-start px-5 py-3">
                    <div className="mr-4 mt-1 shrink-0">
                      <div className="grid h-8 w-8 place-content-center rounded-full bg-sky-100 text-sky-600">
                        <FaBell className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="grow">
                      <p
                        className="text-sm text-gray-700"
                        dangerouslySetInnerHTML={{
                          __html: notification.message,
                        }}
                      />
                      <span className="mt-1 block text-xs font-normal text-gray-400">
                        {notification.time}
                      </span>
                    </div>
                    <div className="ml-2 shrink-0">
                      <button
                        type="button"
                        className="text-gray-300 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
                        onClick={() => removeNotification(notification.id)}
                      >
                        <FaTimesCircle className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <div className="flex h-[200px] flex-col items-center justify-center text-center text-gray-500">
                <FaInfoCircle className="mb-3 h-10 w-10 text-gray-300" />
                <p className="text-lg">ไม่มีการแจ้งเตือน</p>
              </div>
            )}
          </ul>
          <div className="border-t border-gray-100 p-2">
            <button className="block w-full cursor-pointer rounded-md py-2 text-center text-sm font-semibold text-white bg-[#009FE3] transition-all duration-300 ease-in-out hover:-translate-y-px hover:bg-[#003B71] hover:shadow-lg">
              อ่านทั้งหมด
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
