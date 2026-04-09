import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  ChevronRight, 
  Zap, 
  ShieldCheck, 
  Rocket, 
  Video, 
  Target, 
  TrendingUp, 
  BarChart3, 
  Globe 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const initialServices = [
  { id: "01", title: "Tài Khoản Agency Invoice", icon: ShieldCheck, color: "cyan", status: "Active", leads: 45 },
  { id: "02", title: "Performance Marketing", icon: Rocket, color: "purple", status: "Active", leads: 128 },
  { id: "03", title: "Sản Xuất Video Ngắn", icon: Video, color: "cyan", status: "Active", leads: 89 },
  { id: "04", title: "Chiến Lược Thương Hiệu", icon: Target, color: "purple", status: "Active", leads: 34 },
  { id: "05", title: "Tối Ưu Phễu Chuyển Đổi", icon: TrendingUp, color: "cyan", status: "Draft", leads: 0 },
  { id: "06", title: "Data Analytics & Tracking", icon: BarChart3, color: "purple", status: "Active", leads: 56 },
];

export default function ServicesManager() {
  const [services, setServices] = useState(initialServices);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Dịch vụ & Sản phẩm</h1>
          <p className="text-gray-500 text-sm mt-1">Quản lý danh sách các dịch vụ cốt lõi hiển thị trên website.</p>
        </div>
        <button className="bg-cyan-accent text-black px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-all glow-cyan">
          <Plus size={18} /> Thêm dịch vụ mới
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Tìm kiếm dịch vụ theo tên..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111] border border-white/5 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-cyan-accent/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none bg-[#111] border border-white/5 text-gray-400 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
            <Filter size={16} /> Lọc trạng thái
          </button>
          <button className="flex-1 md:flex-none bg-[#111] border border-white/5 text-gray-400 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
            Sắp xếp: Mới nhất
          </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {services
            .filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((service, i) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#111] border border-white/5 rounded-2xl p-6 group hover:border-cyan-accent/20 transition-all relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-${service.color}-accent/10 flex items-center justify-center text-${service.color}-accent group-hover:scale-110 transition-transform duration-500`}>
                  <service.icon size={28} />
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    service.status === "Active" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                  }`}>
                    {service.status}
                  </span>
                  <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <h3 className="text-xl font-bold group-hover:text-cyan-accent transition-colors">{service.title}</h3>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-bold uppercase tracking-widest">
                  <span>ID: {service.id}</span>
                  <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                  <span>{service.leads} Leads</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-6 border-t border-white/5">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all">
                  <Edit2 size={14} /> Chỉnh sửa
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-red-500/10 hover:text-red-500 rounded-xl text-xs font-bold transition-all">
                  <Trash2 size={14} /> Xóa
                </button>
                <button className="p-3 bg-white/5 hover:bg-cyan-accent hover:text-black rounded-xl transition-all">
                  <Eye size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Add New Card Placeholder */}
        <button className="border-2 border-dashed border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:border-cyan-accent/30 hover:bg-cyan-accent/5 transition-all group min-h-[280px]">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:bg-cyan-accent group-hover:text-black transition-all">
            <Plus size={32} />
          </div>
          <div className="text-center">
            <div className="font-bold text-gray-400 group-hover:text-white transition-colors">Thêm dịch vụ mới</div>
            <div className="text-xs text-gray-600 mt-1">Tạo trang chi tiết và nội dung thực chiến</div>
          </div>
        </button>
      </div>
    </div>
  );
}
