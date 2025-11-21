import { useSidebar } from "@/context/SidebarContext";
import React from "react";

const Backdrop: React.FC = () => {
  const { isMobileMenuOpen, toggleMobileMenu } = useSidebar();

  if (!isMobileMenuOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
      onClick={toggleMobileMenu}
    />
  );
};

export default Backdrop;
