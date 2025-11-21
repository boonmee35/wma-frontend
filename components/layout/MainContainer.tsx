"use client";
import React from "react";
import { useSidebar } from "@/context/SidebarContext";

const MainContainer = ({ children }: { children: React.ReactNode }) => {
  const { isCollapsed } = useSidebar();
  return (
    <div
      className={`main-container min-h-screen text-black transition-all duration-300 ${
        isCollapsed ? "lg:pl-0" : "lg:pl-[290px]"
      }`}
    >
      {" "}
      {children}
    </div>
  );
};

export default MainContainer;
