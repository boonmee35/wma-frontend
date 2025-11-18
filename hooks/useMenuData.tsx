"use client";
import React, { useEffect, useReducer } from "react";
import type { JSX } from "react";
import {
  FileText,
  Calendar,
  DollarSign,
  ReceiptText,
  List,
  ImageIcon,
  Megaphone,
  Wallet,
  Lock,
  UserCircleIcon,
  Settings,
} from "lucide-react";

interface NavItem {
  icon?: JSX.Element;
  name: string;
  path?: string;
  subItems?: { name: string; path: string }[];
}

const iconMap: Record<string, JSX.Element> = {
  FileText: <FileText />,
  Calendar: <Calendar />,
  DollarSign: <DollarSign />,
  ReceiptText: <ReceiptText />,
  List: <List />,
  ImageIcon: <ImageIcon />,
  Megaphone: <Megaphone />,
  Wallet: <Wallet />,
  Lock: <Lock />,
  UserCircleIcon: <UserCircleIcon />,
  Settings: <Settings />,
};

// -------------------- Reducer --------------------
type State = {
  loading: boolean;
  error: string | null;
  navItems: NavItem[];
  othersItems: NavItem[];
  menuList: any[];
};

type Action =
  | { type: "FETCH_START" }
  | {
      type: "FETCH_SUCCESS";
      payload: {
        navItems: NavItem[];
        othersItems: NavItem[];
        menuList: any[];
      };
    }
  | { type: "FETCH_ERROR"; payload: string };

const initialState: State = {
  loading: true,
  error: null,
  navItems: [],
  othersItems: [],
  menuList: [],
};

function menuReducer(state: State, action: Action): State {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        navItems: action.payload.navItems,
        othersItems: action.payload.othersItems,
        menuList: action.payload.menuList,
      };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

// -------------------- Custom Hook --------------------
export function useMenuData() {
  const [state, dispatch] = useReducer(menuReducer, initialState);

  const fetchMenus = async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const res = await fetch(`/api/users/menu`, { method: "GET" });
      if (!res.ok) throw new Error("ไม่สามารถโหลดเมนูได้");
      const datalist = await res.json();
      const data = datalist.data;
      // ✅ กรองเฉพาะที่ access = true
      const menuAccess = data.filter(
        (m: any) => m.module.permissions.access === true
      );

      // ✅ แบ่งเมนูพ่อ (path === null) และลูก (มี parent_id)
      const parentMenus = menuAccess.filter(
        (m: any) => m.module.path === null && m.module.is_active
      );
      const childMenus = menuAccess.filter(
        (m: any) => m.module.parent_id !== null && m.module.is_active
      );

      // ✅ เมนูหลัก (main)
      const mainMenus = menuAccess.filter(
        (m: any) => m.module.menu_type === "main" && m.module.path !== null
      );

      // ✅ แปลง main menu → nav bar
      const formattedNav: NavItem[] = mainMenus.map((m: any) => ({
        icon: iconMap[m.module.icon] || <FileText />,
        name: m.module.name,
        path: m.module.path,
      }));

      // ✅ group ลูกตาม parent_id
      const grouped: Record<number, any[]> = {};
      childMenus.forEach((m: any) => {
        const pid = m.module.parent_id;
        if (pid) {
          if (!grouped[pid]) grouped[pid] = [];
          grouped[pid].push(m.module);
        }
      });

      // ✅ แปลงเป็น othersItems (เมนูพ่อและลูก)
      const formattedOthers: NavItem[] = parentMenus.map((parent: any) => {
        const subs = grouped[parent.module.id] || [];
        return {
          icon: iconMap[parent.module.icon] || <Settings />,
          name: parent.module.name,
          subItems: subs.map((s) => ({
            name: s.name,
            path: s.path || "#",
          })),
        };
      });

      dispatch({
        type: "FETCH_SUCCESS",
        payload: {
          navItems: formattedNav,
          othersItems: formattedOthers,
          menuList: data,
        },
      });
    } catch (err: any) {
      console.error("❌ Error loading menu:", err);
      dispatch({
        type: "FETCH_ERROR",
        payload: err.message || "เกิดข้อผิดพลาดในการโหลดเมนู",
      });
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  return {
    ...state,
    refresh: fetchMenus,
  };
}
