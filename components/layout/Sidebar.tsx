"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Home,
  FileText,
  CreditCard,
  Wrench,
  Users,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

interface SidebarProps {
  role: "tenant" | "landlord" | "staff" | "admin";
}

export default function Sidebar({ role }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = {
    tenant: [
      { label: "Trang chủ", icon: LayoutDashboard, href: "/tenant" },
      { label: "Tìm kiếm nhà", icon: Home, href: "/tenant/search" },
      { label: "Yêu cầu thuê", icon: FileText, href: "/tenant/requests" },
      { label: "Hợp đồng", icon: FileText, href: "/tenant/contracts" },
      { label: "Hóa đơn", icon: CreditCard, href: "/tenant/invoices" },
      { label: "Bảo trì", icon: Wrench, href: "/tenant/maintenance" },
    ],
    landlord: [
      { label: "Trang chủ", icon: LayoutDashboard, href: "/partner" },
      { label: "Tài sản của tôi", icon: Home, href: "/partner/properties" },
      { label: "Hợp tác", icon: Users, href: "/partner/contracts" },
      { label: "Doanh thu", icon: CreditCard, href: "/partner/revenue" },
      { label: "Hoa hồng", icon: CreditCard, href: "/partner/commission" },
    ],
    staff: [
      { label: "Trang chủ", icon: LayoutDashboard, href: "/staff" },
      { label: "Duyệt yêu cầu", icon: FileText, href: "/staff/approvals" },
      { label: "Hợp đồng", icon: FileText, href: "/staff/contracts" },
      { label: "Bảo trì", icon: Wrench, href: "/staff/maintenance" },
      { label: "Hỗ trợ", icon: Users, href: "/staff/support" },
      { label: "Báo cáo", icon: CreditCard, href: "/staff/reports" },
    ],
    admin: [
      { label: "Trang chủ", icon: LayoutDashboard, href: "/admin" },
      { label: "Quản lý nhà", icon: Home, href: "/admin/properties" },
      { label: "Hợp tác", icon: Users, href: "/admin/partnerships" },
      { label: "Hóa đơn", icon: CreditCard, href: "/admin/invoices" },
      { label: "Doanh thu", icon: CreditCard, href: "/admin/revenue" },
      { label: "Nhân viên", icon: Users, href: "/admin/staff" },
      { label: "Cấu hình", icon: Settings, href: "/admin/settings" },
    ],
  };

  const currentMenuItems = menuItems[role];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-20 left-4 z-40 p-2 bg-primary text-white rounded-lg"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <aside
        className={`fixed md:relative md:flex w-64 h-screen bg-white border-r border-border flex-col transition-transform duration-300 z-30 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-4 border-b border-border">
          <div className="font-bold text-lg text-primary">RentalHub</div>
          <div className="text-xs text-muted-foreground capitalize mt-1">
            {role}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {currentMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted hover:text-primary transition"
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition">
            <Settings className="w-5 h-5" />
            <span>Cài đặt</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition">
            <LogOut className="w-5 h-5" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
