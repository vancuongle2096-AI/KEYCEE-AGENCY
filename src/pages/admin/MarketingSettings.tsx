import React, { useState } from "react";
import { 
  Globe, 
  Search, 
  BarChart3, 
  Zap, 
  Save, 
  Code, 
  Facebook, 
  Youtube, 
  Instagram, 
  Layout, 
  Type, 
  Link as LinkIcon, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import { motion } from "motion/react";

export default function MarketingSettings() {
  const [activeTab, setActiveTab] = useState("seo");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Marketing & SEO</h1>
          <p className="text-gray-500 text-sm mt-1">Cấu hình mã theo dõi chuyển đổi và tối ưu hóa công cụ tìm kiếm.</p>
        </div>
        <button className="bg-cyan-accent text-black px-8 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-all glow-cyan">
          <Save size={16} /> Lưu cấu hình
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1 bg-white/5 rounded-2xl w-fit">
        {[
          { id: "seo", label: "Tối ưu SEO", icon: Search },
          { id: "tracking", label: "Mã theo dõi", icon: Code },
          { id: "analytics", label: "Báo cáo & Analytics", icon: BarChart3 },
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
          {activeTab === "seo" && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#111] border border-white/5 rounded-2xl p-8 space-y-8"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-cyan-accent mb-2">
                  <Globe size={20} />
                  <h3 className="font-bold text-lg">SEO Tổng thể (Global SEO)</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Meta Title (Tiêu đề trang)</label>
                    <input 
                      type="text" 
                      defaultValue="Keycee Media | Hệ Sinh Thái Digital Marketing Thực Chiến"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                      <span>Đề xuất: 50-60 ký tự</span>
                      <span className="text-cyan-accent">62 ký tự</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Meta Description (Mô tả trang)</label>
                    <textarea 
                      rows={4}
                      defaultValue="Keycee Media cung cấp giải pháp Digital Marketing trọn gói: Chạy Ads Performance, Sản xuất Video Viral, Quản trị Fanpage và Xây dựng chiến lược thương hiệu thực chiến."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all resize-none"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                      <span>Đề xuất: 150-160 ký tự</span>
                      <span className="text-cyan-accent">158 ký tự</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Keywords (Từ khóa chính)</label>
                    <input 
                      type="text" 
                      defaultValue="digital marketing, performance ads, keycee media, agency ads"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 text-purple-accent mb-2">
                  <Layout size={20} />
                  <h3 className="font-bold text-lg">Open Graph (Social Sharing)</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-white/2 rounded-xl border border-dashed border-white/10 flex flex-col items-center justify-center gap-4 py-12 group hover:border-cyan-accent/30 transition-all">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:bg-cyan-accent group-hover:text-black transition-all">
                      <Zap size={24} />
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-bold text-gray-400">Tải lên hình ảnh chia sẻ (1200x630px)</div>
                      <div className="text-[10px] text-gray-600 mt-1">Định dạng: JPG, PNG, WebP</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "tracking" && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#111] border border-white/5 rounded-2xl p-8 space-y-8"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-cyan-accent mb-2">
                  <Facebook size={20} />
                  <h3 className="font-bold text-lg">Facebook Pixel & Conversion API</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Pixel ID</label>
                    <input type="text" placeholder="Nhập Pixel ID..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Access Token (CAPI)</label>
                    <textarea rows={3} placeholder="Nhập Access Token..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all resize-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 text-purple-accent mb-2">
                  <Code size={20} />
                  <h3 className="font-bold text-lg">Google Tag Manager & Analytics</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">GTM ID</label>
                    <input type="text" placeholder="GTM-XXXXXXX" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">GA4 Measurement ID</label>
                    <input type="text" placeholder="G-XXXXXXXXXX" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-none transition-all" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar Status / Help */}
        <div className="space-y-8">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-6">Trạng thái Tracking</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <Facebook size={16} className="text-blue-500" />
                  <span className="text-sm font-bold">FB Pixel</span>
                </div>
                <CheckCircle2 size={16} className="text-green-500" />
              </div>
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <Code size={16} className="text-cyan-accent" />
                  <span className="text-sm font-bold">Google GTM</span>
                </div>
                <AlertCircle size={16} className="text-yellow-500" />
              </div>
              <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
                <div className="flex items-center gap-3">
                  <Search size={16} className="text-purple-accent" />
                  <span className="text-sm font-bold">SEO Indexing</span>
                </div>
                <CheckCircle2 size={16} className="text-green-500" />
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h4 className="font-bold mb-4">Tại sao cần cài đặt này?</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Việc cài đặt chính xác các mã theo dõi giúp bạn đo lường hiệu quả quảng cáo (ROAS), hành vi khách hàng và tối ưu hóa thứ hạng tìm kiếm tự nhiên trên Google.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
