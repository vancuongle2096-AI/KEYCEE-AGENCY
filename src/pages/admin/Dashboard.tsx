import React from "react";
import { 
  Users, 
  MessageCircle, 
  TrendingUp, 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { label: "Tổng lượt truy cập", value: "45,231", change: "+12.5%", isPositive: true, icon: Users, color: "cyan" },
  { label: "Lead mới (24h)", value: "124", change: "+5.2%", isPositive: true, icon: MessageCircle, color: "purple" },
  { label: "Tỷ lệ chuyển đổi", value: "3.2%", change: "-1.1%", isPositive: false, icon: TrendingUp, color: "cyan" },
  { label: "Ngân sách Ads quản lý", value: "1.2B", change: "+8.4%", isPositive: true, icon: BarChart3, color: "purple" },
];

const recentLeads = [
  { id: 1, name: "Nguyễn Văn A", service: "Tài khoản Agency", status: "Mới", time: "10 phút trước", email: "a@gmail.com" },
  { id: 2, name: "Trần Thị B", service: "Performance Ads", status: "Đã liên hệ", time: "2 giờ trước", email: "b@gmail.com" },
  { id: 3, name: "Lê Văn C", service: "Video Production", status: "Mới", time: "5 giờ trước", email: "c@gmail.com" },
  { id: 4, name: "Phạm Văn D", service: "Brand Identity", status: "Đã chốt", time: "1 ngày trước", email: "d@gmail.com" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Tổng quan hệ thống</h1>
          <p className="text-gray-500 text-sm mt-1">Chào mừng quay trở lại, đây là những gì đang diễn ra hôm nay.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 flex items-center gap-2 text-xs font-bold text-gray-400">
            <Clock size={14} />
            Cập nhật: 25/03/2026 14:42
          </div>
          <button className="bg-cyan-accent text-black px-6 py-2 rounded-xl font-bold text-sm hover:scale-105 transition-all glow-cyan">
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-[#111] border border-white/5 rounded-2xl relative overflow-hidden group hover:border-cyan-accent/20 transition-all"
          >
            <div className={`absolute -top-10 -right-10 w-32 h-32 bg-${stat.color}-accent/5 blur-3xl rounded-full group-hover:bg-${stat.color}-accent/10 transition-all`} />
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-${stat.color}-accent/10 flex items-center justify-center text-${stat.color}-accent`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.isPositive ? "text-green-500" : "text-red-500"}`}>
                {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <div className="text-2xl font-black mb-1">{stat.value}</div>
            <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Leads Table */}
        <div className="lg:col-span-2 bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold text-lg">Lead mới nhất</h3>
            <button className="text-cyan-accent text-xs font-bold uppercase tracking-widest hover:underline">Xem tất cả</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/2 border-b border-white/5">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Khách hàng</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Dịch vụ</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Trạng thái</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/2 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold">{lead.name}</div>
                      <div className="text-xs text-gray-500">{lead.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-300">{lead.service}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        lead.status === "Mới" ? "bg-cyan-accent/10 text-cyan-accent" : 
                        lead.status === "Đã liên hệ" ? "bg-purple-accent/10 text-purple-accent" : 
                        "bg-green-500/10 text-green-500"
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500">
                      {lead.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Health / Quick Actions */}
        <div className="space-y-8">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-6">Trạng thái hệ thống</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold">Website Frontend</span>
                </div>
                <CheckCircle2 size={16} className="text-green-500" />
              </div>
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold">Database (Firestore)</span>
                </div>
                <CheckCircle2 size={16} className="text-green-500" />
              </div>
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-bold">Media Storage</span>
                </div>
                <AlertCircle size={16} className="text-yellow-500" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-accent/20 to-purple-accent/20 border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Cần hỗ trợ kỹ thuật?</h3>
              <p className="text-xs text-gray-400 mb-6 leading-relaxed">Đội ngũ Keycee luôn sẵn sàng hỗ trợ bạn tối ưu hóa hệ thống quản trị.</p>
              <button className="w-full py-3 bg-white text-black font-bold rounded-xl text-sm hover:scale-105 transition-all">
                Liên hệ Support
              </button>
            </div>
            <BarChart3 size={120} className="absolute -bottom-10 -right-10 text-white/5 -rotate-12 group-hover:rotate-0 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </div>
  );
}
