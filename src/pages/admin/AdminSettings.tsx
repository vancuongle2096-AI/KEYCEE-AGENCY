import React from "react";
import { 
  Settings, 
  User, 
  Lock, 
  Database, 
  Cloud, 
  Bell, 
  Shield, 
  Save, 
  CheckCircle2, 
  AlertCircle,
  Zap,
  RefreshCcw
} from "lucide-react";
import { motion } from "motion/react";

export default function AdminSettings() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Cài đặt hệ thống</h1>
          <p className="text-gray-500 text-sm mt-1">Quản lý tài khoản quản trị, bảo mật và cấu hình máy chủ.</p>
        </div>
        <button className="bg-cyan-accent text-black px-8 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-all glow-cyan">
          <Save size={16} /> Lưu cấu hình
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Admin Profile */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#111] border border-white/5 rounded-2xl p-8 space-y-8"
          >
            <div className="flex items-center gap-3 text-cyan-accent mb-2">
              <User size={20} />
              <h3 className="font-bold text-lg">Thông tin tài khoản</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Tên hiển thị</label>
                <input type="text" defaultValue="Admin Keycee" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email quản trị</label>
                <input type="email" defaultValue="admin@keyceemedia.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
              </div>
            </div>
            <div className="pt-8 border-t border-white/5">
              <div className="flex items-center gap-3 text-purple-accent mb-6">
                <Lock size={20} />
                <h3 className="font-bold text-lg">Đổi mật khẩu</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Mật khẩu cũ</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Mật khẩu mới</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Xác nhận mật khẩu</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Database & Backup */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#111] border border-white/5 rounded-2xl p-8 space-y-8"
          >
            <div className="flex items-center gap-3 text-cyan-accent mb-2">
              <Database size={20} />
              <h3 className="font-bold text-lg">Dữ liệu & Sao lưu</h3>
            </div>
            <div className="flex items-center justify-between p-6 bg-white/2 rounded-2xl border border-white/5">
              <div className="space-y-1">
                <div className="font-bold">Sao lưu tự động hàng ngày</div>
                <div className="text-xs text-gray-500">Lần cuối: 25/03/2026 04:00 AM</div>
              </div>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all">
                  <RefreshCcw size={14} /> Sao lưu ngay
                </button>
                <div className="w-12 h-6 bg-cyan-accent rounded-full relative p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-black rounded-full absolute right-1"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar Status / Help */}
        <div className="space-y-8">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-6">Bảo mật hệ thống</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <Shield size={16} className="text-green-500" />
                  <span className="text-sm font-bold">SSL Certificate</span>
                </div>
                <CheckCircle2 size={16} className="text-green-500" />
              </div>
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <Lock size={16} className="text-cyan-accent" />
                  <span className="text-sm font-bold">2FA Auth</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Tắt</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <Cloud size={16} className="text-purple-accent" />
                  <span className="text-sm font-bold">Cloudflare WAF</span>
                </div>
                <CheckCircle2 size={16} className="text-green-500" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-2xl p-6">
            <div className="flex items-center gap-3 text-red-500 mb-4">
              <AlertCircle size={20} />
              <h4 className="font-bold">Khu vực nguy hiểm</h4>
            </div>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">Xóa toàn bộ dữ liệu hoặc đặt lại hệ thống sẽ không thể khôi phục.</p>
            <button className="w-full py-3 border border-red-500/20 text-red-500 font-bold rounded-xl text-sm hover:bg-red-500 hover:text-white transition-all">
              Xóa dữ liệu hệ thống
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
