import { motion, AnimatePresence } from "motion/react";
import React, { useState, useEffect } from "react";
import { Search, ArrowRight, Clock, Calendar, User, ChevronRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
}

const ALL_ARTICLES: Article[] = [
  {
    id: 1,
    title: "Cập Nhật 5 Xu Hướng Facebook Marketing 2026: Thay Đổi Hay Là Chết?",
    excerpt: "Khám phá những thay đổi cốt lõi trong thuật toán Meta và cách các thương hiệu hàng đầu đang thích nghi để duy trì ROAS ổn định trong kỷ nguyên AI.",
    category: "Meta & Zalo",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000",
    author: "Keycee Expert",
    date: "24/03/2026",
    readTime: "5 phút đọc",
    featured: true
  },
  {
    id: 2,
    title: "Cách Tối Ưu ROAS X10 Với TikTok Shop Cho Ngành Thời Trang",
    excerpt: "Chiến lược thực chiến giúp brand thời trang local đạt doanh thu tỷ đồng chỉ sau 1 tháng triển khai TikTok Shop.",
    category: "TikTok Marketing",
    image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=1000",
    author: "Minh Trần",
    date: "22/03/2026",
    readTime: "7 phút đọc"
  },
  {
    id: 3,
    title: "Google Ads PMax: Bí Kíp Kiểm Soát Chi Phí Hiệu Quả",
    excerpt: "Đừng để PMax 'đốt' tiền của bạn. Hướng dẫn chi tiết cách cấu hình tín hiệu đối tượng và loại trừ vị trí rác.",
    category: "Google Ads",
    image: "https://images.unsplash.com/photo-1573163231162-717df3f80ce4?auto=format&fit=crop&q=80&w=1000",
    author: "Hoàng Lê",
    date: "20/03/2026",
    readTime: "6 phút đọc"
  },
  {
    id: 4,
    title: "Xây Dựng Hệ Thống E-commerce Bền Vững Trên Đa Nền Tảng",
    excerpt: "Tại sao bạn không nên chỉ phụ thuộc vào một sàn TMĐT? Lộ trình xây dựng hệ sinh thái bán lẻ hiện đại.",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000",
    author: "Thảo Vy",
    date: "18/03/2026",
    readTime: "8 phút đọc"
  },
  {
    id: 5,
    title: "Brand Marketing Trong Kỷ Nguyên Số: Khi Cảm Xúc Là Vũ Khí",
    excerpt: "Làm thế nào để khách hàng yêu mến thương hiệu của bạn giữa hàng ngàn đối thủ cạnh tranh?",
    category: "Brand Marketing",
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=1000",
    author: "Keycee Team",
    date: "15/03/2026",
    readTime: "10 phút đọc"
  },
  {
    id: 6,
    title: "Zalo Official Account: Kênh Chăm Sóc Khách Hàng Không Thể Bỏ Qua",
    excerpt: "Tối ưu hóa tỷ lệ chuyển đổi từ khách hàng cũ với hệ thống Zalo OA tự động hóa.",
    category: "Meta & Zalo",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000",
    author: "An Nguyễn",
    date: "12/03/2026",
    readTime: "4 phút đọc"
  }
];

const CATEGORIES = ["Tất cả", "TikTok Marketing", "Google Ads", "Meta & Zalo", "E-commerce", "Brand Marketing"];

const TRENDING_POSTS = [
  "Cách hạ giá Lead 50% với Creative Testing",
  "Thuật toán TikTok 2026 có gì mới?",
  "Xây dựng phễu bán hàng triệu đô trên Landing Page",
  "Bí mật đằng sau các chiến dịch Black Friday thành công",
  "Tối ưu hóa chuyển đổi với tâm lý học hành vi"
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("Meta & Zalo");
  const [email, setEmail] = useState("");
  const [isEmailValid, setIsEmailValid] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredArticles = ALL_ARTICLES.filter(article => {
    const matchesCategory = activeCategory === "Tất cả" || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && !article.featured;
  });

  const featuredArticle = ALL_ARTICLES.find(a => a.featured);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      alert("Cảm ơn bạn đã đăng ký!");
      setEmail("");
      setIsEmailValid(true);
    } else {
      setIsEmailValid(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-cyan-accent/30 selection:text-cyan-accent">
      <Navbar />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold tracking-tight mb-8"
            >
              Kiến Thức Thực Chiến <br />
              <span className="text-gradient-cyan">& Cập Nhật Thuật Toán</span>
            </motion.h1>

            {/* Category Filters */}
            <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === cat 
                      ? "bg-cyan-accent text-black glow-cyan" 
                      : "bg-card border border-white/10 text-gray-400 hover:border-cyan-accent/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Article */}
                    <motion.div
                      key={featuredArticle.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="mb-16"
                    >
                      <Link to={`/blog/${featuredArticle.id}`} className="block group">
                        <div className="glass-card border-white/10 bg-card/40 overflow-hidden">
                          <div className="grid grid-cols-1 lg:grid-cols-2">
                            <div className="relative aspect-video lg:aspect-auto overflow-hidden">
                              <img 
                                src={featuredArticle.image} 
                                alt={featuredArticle.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-linear-to-r from-background/80 via-transparent to-transparent lg:hidden" />
                            </div>
                            <div className="p-8 md:p-12 flex flex-col justify-center relative">
                              <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-accent/5 blur-[80px] rounded-full" />
                              
                              <div className="flex items-center gap-3 mb-6">
                                <span className="px-3 py-1 bg-purple-accent/20 text-purple-accent text-[10px] font-black uppercase tracking-widest rounded-full border border-purple-accent/30 glow-purple">
                                  Lựa chọn của biên tập viên
                                </span>
                                <span className="text-gray-500 text-xs font-medium uppercase tracking-widest">{featuredArticle.category}</span>
                              </div>

                              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight group-hover:text-cyan-accent transition-colors">
                                {featuredArticle.title}
                              </h2>
                              
                              <p className="text-gray-400 text-lg mb-8 line-clamp-3">
                                {featuredArticle.excerpt}
                              </p>

                              <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
                                <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-accent to-purple-accent p-[1px]">
                                    <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                                      <User size={20} className="text-gray-500" />
                                    </div>
                                  </div>
                                  <div>
                                    <p className="text-sm font-bold">{featuredArticle.author}</p>
                                    <div className="flex items-center gap-3 text-xs text-gray-500">
                                      <span className="flex items-center gap-1"><Clock size={12} /> {featuredArticle.readTime}</span>
                                      <span className="flex items-center gap-1"><Calendar size={12} /> {featuredArticle.date}</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="px-8 py-3 bg-cyan-accent text-black font-black uppercase tracking-widest text-[11px] rounded-full glow-cyan group-hover:scale-105 transition-all">
                                  Đọc Bài Viết
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Article Grid */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredArticles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Link to={`/blog/${article.id}`} className="group block h-full">
                        <div className="glass-card border-white/10 bg-card/20 overflow-hidden h-full flex flex-col group-hover:border-cyan-accent/30 group-hover:glow-cyan transition-all duration-500">
                          <div className="relative aspect-video overflow-hidden">
                            <img 
                              src={article.image} 
                              alt={article.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-4 left-4">
                              <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-cyan-accent text-[10px] font-black uppercase tracking-widest rounded-full border border-cyan-accent/30">
                                [{article.category}]
                              </span>
                            </div>
                          </div>
                          <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold mb-4 line-clamp-2 group-hover:text-cyan-accent transition-colors">
                              {article.title}
                            </h3>
                            <div className="mt-auto pt-4 flex items-center justify-between text-xs text-gray-500">
                              <span>{article.date}</span>
                              <span className="flex items-center gap-1 text-cyan-accent font-bold group-hover:gap-2 transition-all">
                                Xem thêm <ArrowRight size={14} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {filteredArticles.length === 0 && (
                <div className="text-center py-20 glass-card border-white/5 bg-card/20">
                  <p className="text-gray-500">Không tìm thấy bài viết nào trong danh mục này.</p>
                </div>
              )}

              <div className="mt-12 text-center">
                <button className="px-10 py-4 border border-white/10 rounded-full text-sm font-bold hover:border-cyan-accent hover:text-cyan-accent transition-all">
                  Tải Thêm Bài Viết
                </button>
              </div>
            </div>

            {/* Right Column: Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="sticky top-32 space-y-8">
                {/* Search Widget */}
                <div className="glass-card border-white/10 bg-card/40 p-6">
                  <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Tìm kiếm</h4>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input 
                      type="text" 
                      placeholder="Nhập từ khóa..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-background border border-white/10 rounded-xl pl-12 pr-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Trending Widget */}
                <div className="glass-card border-white/10 bg-card/40 p-6">
                  <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">Bài Viết Đọc Nhiều Nhất</h4>
                  <div className="space-y-6">
                    {TRENDING_POSTS.map((post, i) => (
                      <div key={i} className="flex gap-4 group cursor-pointer">
                        <span className="text-2xl font-black text-white/10 group-hover:text-cyan-accent transition-colors">
                          0{i + 1}
                        </span>
                        <p className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors leading-snug">
                          {post}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Newsletter Widget */}
                <div className="relative overflow-hidden rounded-2xl p-8 bg-linear-to-br from-purple-accent/20 to-cyan-accent/5 border border-white/10">
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-accent/20 blur-[50px] rounded-full" />
                  
                  <h4 className="text-xl font-bold mb-2 relative z-10">Nhận Bí Kíp X3 Doanh Thu Hàng Tuần</h4>
                  <p className="text-sm text-gray-400 mb-6 relative z-10">Tham gia cùng 5,000+ CEO và Marketers nhận bản tin độc quyền.</p>
                  
                  <form onSubmit={handleNewsletterSubmit} className="space-y-3 relative z-10">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                      <input 
                        type="email" 
                        placeholder="Email của bạn"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full bg-black/40 border rounded-xl pl-12 pr-4 py-3 focus:outline-hidden transition-all text-sm ${
                          isEmailValid ? "border-white/10 focus:border-cyan-accent" : "border-red-500"
                        }`}
                      />
                    </div>
                    {!isEmailValid && <p className="text-[10px] text-red-500 ml-1">Vui lòng nhập email hợp lệ.</p>}
                    <button className="w-full py-3.5 bg-cyan-accent text-black font-black uppercase tracking-widest text-[10px] rounded-xl glow-cyan hover:scale-[1.02] transition-all">
                      Đăng Ký Ngay
                    </button>
                  </form>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
