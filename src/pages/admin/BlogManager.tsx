import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  Calendar,
  User,
  Tag,
  FileText,
  CheckCircle2,
  Clock,
  TrendingUp
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const initialPosts = [
  { id: "1", title: "Xu hướng Performance Ads 2026", author: "Admin", category: "Ads", status: "Published", date: "25/03/2026", views: 1240 },
  { id: "2", title: "Cách tối ưu hóa Video ngắn cho TikTok", author: "Creative Team", category: "Video", status: "Published", date: "24/03/2026", views: 850 },
  { id: "3", title: "Xây dựng thương hiệu từ con số 0", author: "Admin", category: "Branding", status: "Draft", date: "23/03/2026", views: 0 },
  { id: "4", title: "Tại sao doanh nghiệp cần Agency Invoice?", author: "Ads Expert", category: "Agency", status: "Published", date: "22/03/2026", views: 2100 },
  { id: "5", title: "Quy trình sáng tạo nội dung thực chiến", author: "Content Lead", category: "Content", status: "Published", date: "21/03/2026", views: 560 },
];

export default function BlogManager() {
  const [posts, setPosts] = useState(initialPosts);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Quản lý Bài viết</h1>
          <p className="text-gray-500 text-sm mt-1">Viết bài mới, chỉnh sửa nội dung và quản lý tin tức trên Blog.</p>
        </div>
        <button className="bg-cyan-accent text-black px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-all glow-cyan">
          <Plus size={18} /> Viết bài mới
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Tìm kiếm bài viết theo tiêu đề..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111] border border-white/5 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-cyan-accent/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none bg-[#111] border border-white/5 text-gray-400 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
            <Filter size={16} /> Chuyên mục
          </button>
          <button className="flex-1 md:flex-none bg-[#111] border border-white/5 text-gray-400 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
            Sắp xếp: Mới nhất
          </button>
        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/2 border-b border-white/5">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Bài viết</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Tác giả</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Chuyên mục</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Trạng thái</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Ngày đăng</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {posts
                  .filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((post, i) => (
                  <motion.tr 
                    key={post.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-white/2 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-500">
                          <FileText size={18} />
                        </div>
                        <div>
                          <div className="font-bold text-sm group-hover:text-cyan-accent transition-colors">{post.title}</div>
                          <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{post.views} lượt xem</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <User size={12} />
                        {post.author}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Tag size={12} />
                        {post.category}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        post.status === "Published" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                      }`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar size={12} />
                        {post.date}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 transition-colors">
                          <Edit2 size={16} />
                        </button>
                        <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 transition-colors">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 hover:bg-white/5 rounded-lg text-red-500/50 hover:text-red-500 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-[#111] border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-accent/10 flex items-center justify-center text-cyan-accent">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="text-2xl font-black">24</div>
            <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Bài viết đã đăng</div>
          </div>
        </div>
        <div className="p-6 bg-[#111] border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-accent/10 flex items-center justify-center text-purple-accent">
            <Clock size={24} />
          </div>
          <div>
            <div className="text-2xl font-black">12</div>
            <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Bản nháp</div>
          </div>
        </div>
        <div className="p-6 bg-[#111] border border-white/5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="text-2xl font-black">4.5K</div>
            <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Tổng lượt xem tháng</div>
          </div>
        </div>
      </div>
    </div>
  );
}
