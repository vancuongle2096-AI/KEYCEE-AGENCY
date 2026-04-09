import React, { useState } from "react";
import { 
  LayoutDashboard, 
  Settings, 
  Layers, 
  Image as ImageIcon, 
  BarChart3, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Search,
  Globe,
  Zap,
  FileText
} from "lucide-react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const menuItems = [
  { label: "Tổng quan", icon: LayoutDashboard, path: "/admin" },
  { label: "Quản lý Giao diện", icon: Layers, path: "/admin/page-builder" },
  { label: "Dịch vụ & Sản phẩm", icon: Zap, path: "/admin/services" },
  { label: "Bài viết Blog", icon: FileText, path: "/admin/blog" },
  { label: "Thư viện Media", icon: ImageIcon, path: "/admin/media" },
  { label: "Marketing & SEO", icon: Globe, path: "/admin/marketing" },
  { label: "Cài đặt hệ thống", icon: Settings, path: "/admin/settings" },
];

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-[#111] border-r border-white/5 flex flex-col z-50 relative"
      >
        <div className="p-6 flex items-center justify-between border-b border-white/5 h-20">
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-accent flex items-center justify-center text-black font-black">K</div>
              <span className="font-black uppercase tracking-tighter text-xl">Keycee <span className="text-cyan-accent">Admin</span></span>
            </div>
          ) : (
            <div className="w-8 h-8 rounded-lg bg-cyan-accent flex items-center justify-center text-black font-black mx-auto">K</div>
          )}
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all group relative ${
                  isActive 
                  ? "bg-cyan-accent text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.2)]" 
                  : "text-gray-500 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon size={20} className={isActive ? "text-black" : "group-hover:text-cyan-accent transition-colors"} />
                {isSidebarOpen && <span>{item.label}</span>}
                {!isSidebarOpen && (
                  <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-xs font-bold rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button className="w-full flex items-center gap-4 p-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all">
            <LogOut size={20} />
            {isSidebarOpen && <span>Đăng xuất</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-[#111] border-b border-white/5 px-8 flex items-center justify-between z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg text-gray-400"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="relative hidden md:block">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                placeholder="Tìm kiếm nhanh..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-accent/50 w-64 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 hover:bg-white/5 rounded-lg text-gray-400">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#111]"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-white/5">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold">Admin Keycee</div>
                <div className="text-[10px] text-cyan-accent font-bold uppercase tracking-widest">Super Admin</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-accent to-purple-accent p-[2px]">
                <div className="w-full h-full rounded-full bg-[#111] flex items-center justify-center text-xs font-bold">AK</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#0a0a0a]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
