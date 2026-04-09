import React, { useState } from "react";
import { 
  Save, 
  RotateCcw, 
  Eye, 
  Layout, 
  Type, 
  Link as LinkIcon, 
  Video, 
  Globe, 
  Phone, 
  Mail, 
  MapPin,
  Facebook,
  Youtube,
  Instagram,
  Zap
} from "lucide-react";
import { motion } from "motion/react";

export default function PageBuilder() {
  const [activeTab, setActiveTab] = useState("hero");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Quản lý Giao diện</h1>
          <p className="text-gray-500 text-sm mt-1">Chỉnh sửa nội dung hiển thị trên trang chủ và các thành phần chung.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white/5 border border-white/10 text-gray-400 px-6 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-white/10 transition-all">
            <Eye size={16} /> Xem trước
          </button>
          <button className="bg-cyan-accent text-black px-8 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-all glow-cyan">
            <Save size={16} /> Lưu thay đổi
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1 bg-white/5 rounded-2xl w-fit">
        {[
          { id: "hero", label: "Hero Banner", icon: Layout },
          { id: "footer", label: "Footer & Liên hệ", icon: MapPin },
          { id: "social", label: "Mạng xã hội", icon: Globe },
          { id: "config", label: "Cấu hình chung", icon: Zap },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.id 
              ? "bg-white text-black shadow-lg" 
              : "text-gray-500 hover:text-white"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {activeTab === "hero" && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#111] border border-white/5 rounded-2xl p-8 space-y-8"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-cyan-accent mb-2">
                  <Type size={20} />
                  <h3 className="font-bold text-lg">Nội dung văn bản</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Tiêu đề chính (H1)</label>
                    <input 
                      type="text" 
                      defaultValue="Hệ Sinh Thái Digital Marketing Thực Chiến"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Mô tả ngắn</label>
                    <textarea 
                      rows={4}
                      defaultValue="Chúng tôi không chỉ 'chạy ads', chúng tôi xây dựng cỗ máy tăng trưởng doanh thu bền vững cho doanh nghiệp của bạn bằng dữ liệu và sự sáng tạo không giới hạn."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 text-purple-accent mb-2">
                  <LinkIcon size={20} />
                  <h3 className="font-bold text-lg">Nút kêu gọi hành động (CTA)</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Nhãn nút</label>
                    <input 
                      type="text" 
                      defaultValue="Nhận Tư Vấn Chiến Lược"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Đường dẫn (Link)</label>
                    <input 
                      type="text" 
                      defaultValue="/contact"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 text-cyan-accent mb-2">
                  <Video size={20} />
                  <h3 className="font-bold text-lg">Media & Video</h3>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Video URL (YouTube/Vimeo/Direct)</label>
                  <input 
                    type="text" 
                    placeholder="https://..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "footer" && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#111] border border-white/5 rounded-2xl p-8 space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-cyan-accent mb-4">
                    <Mail size={20} />
                    <h3 className="font-bold text-lg">Thông tin liên hệ</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                      <input type="email" defaultValue="contact@keyceemedia.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Hotline</label>
                      <input type="text" defaultValue="09xx xxx xxx" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-purple-accent mb-4">
                    <MapPin size={20} />
                    <h3 className="font-bold text-lg">Văn phòng</h3>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Địa chỉ trụ sở</label>
                    <textarea rows={3} defaultValue="Tòa nhà ABC, Quận 1, TP. Hồ Chí Minh" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all resize-none" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar Help / Preview Card */}
        <div className="space-y-8">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4">Hướng dẫn chỉnh sửa</h3>
            <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
              <p>1. Chọn tab tương ứng với khu vực bạn muốn thay đổi.</p>
              <p>2. Chỉnh sửa nội dung trực tiếp vào các ô nhập liệu.</p>
              <p>3. Nhấn <span className="text-white font-bold">"Xem trước"</span> để kiểm tra giao diện tạm thời.</p>
              <p>4. Nhấn <span className="text-cyan-accent font-bold">"Lưu thay đổi"</span> để áp dụng chính thức lên website.</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-cyan-accent/10 flex items-center justify-center text-cyan-accent mb-4">
              <RotateCcw size={32} />
            </div>
            <h4 className="font-bold mb-2">Khôi phục mặc định?</h4>
            <p className="text-xs text-gray-500 mb-6">Bạn có thể khôi phục lại nội dung ban đầu nếu gặp sự cố trong quá trình chỉnh sửa.</p>
            <button className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Đặt lại tất cả</button>
          </div>
        </div>
      </div>
    </div>
  );
}
