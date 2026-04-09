import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Image as ImageIcon, 
  Video, 
  File, 
  Trash2, 
  Download, 
  Eye, 
  MoreVertical, 
  Grid, 
  List, 
  Upload, 
  CheckCircle2, 
  X 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const initialMedia = [
  { id: 1, name: "hero-banner-v1.jpg", type: "image", size: "1.2 MB", url: "https://picsum.photos/seed/hero/800/600", date: "25/03/2026" },
  { id: 2, name: "agency-account-icon.png", type: "image", size: "450 KB", url: "https://picsum.photos/seed/icon/400/400", date: "24/03/2026" },
  { id: 3, name: "performance-ads-video.mp4", type: "video", size: "12.5 MB", url: "#", date: "23/03/2026" },
  { id: 4, name: "brand-guidelines.pdf", type: "file", size: "3.8 MB", url: "#", date: "22/03/2026" },
  { id: 5, name: "social-media-post-1.jpg", type: "image", size: "890 KB", url: "https://picsum.photos/seed/post1/800/800", date: "21/03/2026" },
  { id: 6, name: "social-media-post-2.jpg", type: "image", size: "920 KB", url: "https://picsum.photos/seed/post2/800/800", date: "20/03/2026" },
  { id: 7, name: "logo-keycee-white.svg", type: "image", size: "12 KB", url: "https://picsum.photos/seed/logo/200/200", date: "19/03/2026" },
  { id: 8, name: "marketing-strategy-doc.docx", type: "file", size: "1.2 MB", url: "#", date: "18/03/2026" },
];

export default function MediaLibrary() {
  const [media, setMedia] = useState(initialMedia);
  const [viewMode, setViewMode] = useState("grid");
  const [isUploading, setIsUploading] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Thư viện Media</h1>
          <p className="text-gray-500 text-sm mt-1">Quản lý tập trung hình ảnh, video và tài liệu của website.</p>
        </div>
        <button 
          onClick={() => setIsUploading(true)}
          className="bg-cyan-accent text-black px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-all glow-cyan"
        >
          <Upload size={18} /> Tải lên tập tin
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Tìm kiếm tập tin theo tên..." 
            className="w-full bg-[#111] border border-white/5 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-cyan-accent/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center bg-[#111] border border-white/5 rounded-xl p-1">
            <button 
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-white/10 text-cyan-accent" : "text-gray-500 hover:text-white"}`}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-white/10 text-cyan-accent" : "text-gray-500 hover:text-white"}`}
            >
              <List size={18} />
            </button>
          </div>
          <button className="bg-[#111] border border-white/5 text-gray-400 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-white/5 transition-all">
            <Filter size={16} /> Loại tập tin
          </button>
        </div>
      </div>

      {/* Media Grid */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {media.map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden group hover:border-cyan-accent/20 transition-all relative"
            >
              <div className="aspect-square bg-white/2 flex items-center justify-center relative overflow-hidden">
                {item.type === "image" ? (
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : item.type === "video" ? (
                  <Video size={48} className="text-purple-accent" />
                ) : (
                  <File size={48} className="text-cyan-accent" />
                )}
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-2 bg-white/10 hover:bg-cyan-accent hover:text-black rounded-lg transition-all">
                    <Eye size={16} />
                  </button>
                  <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all">
                    <Download size={16} />
                  </button>
                  <button className="p-2 bg-white/10 hover:bg-red-500/20 hover:text-red-500 rounded-lg transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <div className="text-xs font-bold truncate mb-1">{item.name}</div>
                <div className="flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  <span>{item.type}</span>
                  <span>{item.size}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/2 border-b border-white/5">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Tên tập tin</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Loại</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Dung lượng</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Ngày tải lên</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {media.map((item) => (
                <tr key={item.id} className="hover:bg-white/2 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center overflow-hidden">
                        {item.type === "image" ? <img src={item.url} className="w-full h-full object-cover" /> : <File size={16} />}
                      </div>
                      <span className="font-bold text-sm">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-500 uppercase font-bold tracking-widest">{item.type}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{item.size}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{item.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500"><Eye size={16} /></button>
                      <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500"><Download size={16} /></button>
                      <button className="p-2 hover:bg-white/5 rounded-lg text-red-500/50 hover:text-red-500"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Upload Modal Overlay */}
      <AnimatePresence>
        {isUploading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#111] border border-white/10 rounded-3xl p-8 max-w-xl w-full relative"
            >
              <button 
                onClick={() => setIsUploading(false)}
                className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full text-gray-500"
              >
                <X size={20} />
              </button>
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Tải lên tập tin</h3>
                <p className="text-gray-500 text-sm">Hỗ trợ hình ảnh, video và tài liệu (Tối đa 50MB)</p>
              </div>

              <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 hover:border-cyan-accent/30 hover:bg-cyan-accent/5 transition-all group cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:bg-cyan-accent group-hover:text-black transition-all">
                  <Upload size={32} />
                </div>
                <div className="text-center">
                  <div className="font-bold text-gray-400 group-hover:text-white transition-colors">Kéo thả tập tin vào đây</div>
                  <div className="text-xs text-gray-600 mt-1">hoặc nhấn để chọn từ máy tính</div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-end gap-4">
                <button 
                  onClick={() => setIsUploading(false)}
                  className="px-6 py-3 text-sm font-bold text-gray-500 hover:text-white transition-colors"
                >
                  Hủy bỏ
                </button>
                <button className="bg-cyan-accent text-black px-8 py-3 rounded-xl font-bold text-sm glow-cyan">
                  Bắt đầu tải lên
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
