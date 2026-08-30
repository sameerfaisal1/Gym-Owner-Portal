/**
 * Shell for every authenticated page: sidebar + topbar + scrollable content.
 */
import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./sidebar.jsx";
import Topbar from "./Topbar.jsx";

const titles = {
  "/": ["Dashboard", "Gym performance at a glance"],
  "/members": ["Members", "Add, view, and manage gym members"],
  "/members/add": ["Add member", "Register a new gym member"],
  "/payments": ["Payments", "Monthly fees — paid and unpaid"],
  "/reports": ["Reports", "Fee collection and membership snapshot"],
  "/settings": ["Settings", "Gym profile and owner account"],
};

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const key = Object.keys(titles)
    .sort((a, b) => b.length - a.length)
    .find((route) => (route === "/" ? pathname === "/" : pathname.startsWith(route)));
  const [title, subtitle] = titles[key] || ["Muscle Mania", ""];
  const memberDetail = pathname.match(/^\/members\/\d+/);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
    <div className="flex h-dvh overflow-hidden bg-ink text-snow">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={memberDetail ? "Member details" : title}
          subtitle={memberDetail ? "Profile, fee, and payment history" : subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
