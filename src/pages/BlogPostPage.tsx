import { motion, useScroll, useSpring } from "motion/react";
import React, { useState, useEffect, useRef } from "react";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Eye, 
  User, 
  ChevronRight, 
  Facebook, 
  Linkedin, 
  Share2, 
  CheckCircle2, 
  ArrowRight, 
  Download,
  Zap,
  MessageSquare,
  Twitter
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const TOC_ITEMS = [
  { id: "tong-quan", label: "Tổng quan dự án" },
  { id: "thach-thuc", label: "Thách thức & Bão quét" },
  { id: "giai-phap", label: "Giải pháp tối ưu CPA" },
  { id: "ket-qua", label: "Kết quả thực tế" },
  { id: "bai-hoc", label: "Bài học kinh nghiệm" },
];

const RELATED_POSTS = [
  {
    id: 2,
    title: "Cách Tối Ưu ROAS X10 Với TikTok Shop Cho Ngành Thời Trang",
    category: "TikTok Marketing",
    image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=1000",
    date: "22/03/2026",
  },
  {
    id: 3,
    title: "Google Ads PMax: Bí Kíp Kiểm Soát Chi Phí Hiệu Quả",
    category: "Google Ads",
    image: "https://images.unsplash.com/photo-1573163231162-717df3f80ce4?auto=format&fit=crop&q=80&w=1000",
    date: "20/03/2026",
  },
  {
    id: 4,
    title: "Xây Dựng Hệ Thống E-commerce Bền Vững Trên Đa Nền Tảng",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000",
    date: "18/03/2026",
  }
];

export default function BlogPostPage() {
  const [activeSection, setActiveSection] = useState("tong-quan");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    TOC_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-accent selection:text-black">
      <Navbar />
      
      {/* Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-accent origin-left z-50 glow-cyan"
        style={{ scaleX }}
      />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* 1. Article Hero Header */}
          <header className="mb-16">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 mb-8">
              <Link to="/" className="hover:text-cyan-accent transition-colors">Trang chủ</Link>
              <ChevronRight size={12} />
              <Link to="/blog" className="hover:text-cyan-accent transition-colors">Kiến thức</Link>
              <ChevronRight size={12} />
              <span className="text-gray-300">Facebook Ads</span>
            </nav>

            <div className="max-w-4xl">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block px-4 py-1.5 bg-cyan-accent/10 text-cyan-accent text-[10px] font-black uppercase tracking-widest rounded-full border border-cyan-accent/30 glow-cyan mb-6"
              >
                [Case Study]
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-bold leading-[1.1] mb-8 tracking-tight"
              >
                Hạ "Giá Lead" 50% & Ổn Định Tài Khoản Cho Chuỗi TMV Giữa Bão Quét
              </motion.h1>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap items-center gap-6 text-sm text-gray-400 border-b border-white/5 pb-8"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-accent to-purple-accent p-[1px]">
                    <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center overflow-hidden">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Author" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="font-bold text-white">Lê Văn Cường</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-cyan-accent" />
                  <span>28-12-2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-cyan-accent" />
                  <span>8 phút đọc</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye size={16} className="text-cyan-accent" />
                  <span>1,240 lượt xem</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-12 relative group"
            >
              <div className="absolute -inset-4 bg-purple-accent/5 blur-[80px] rounded-full -z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="aspect-video w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000" 
                  alt="Hero" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </header>

          {/* 2. Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* A. Left Sticky Sidebar (20%) */}
            <aside className="hidden lg:block lg:col-span-2">
              <div className="sticky top-32 space-y-12">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6">Mục lục</h4>
                  <nav className="space-y-4">
                    {TOC_ITEMS.map((item) => (
                      <a 
                        key={item.id}
                        href={`#${item.id}`}
                        className={`group flex items-center gap-3 text-xs font-bold transition-all ${
                          activeSection === item.id ? "text-cyan-accent" : "text-gray-500 hover:text-white"
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full transition-all ${
                          activeSection === item.id ? "bg-cyan-accent glow-cyan scale-125" : "bg-white/10 group-hover:bg-white/30"
                        }`} />
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Chia sẻ</h4>
                  <div className="flex flex-col gap-4">
                    {[
                      { icon: <Facebook size={18} />, label: "Facebook" },
                      { icon: <MessageSquare size={18} />, label: "Zalo" },
                      { icon: <Linkedin size={18} />, label: "LinkedIn" },
                      { icon: <Twitter size={18} />, label: "Twitter" }
                    ].map((social, i) => (
                      <button 
                        key={i}
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-cyan-accent hover:border-cyan-accent/30 hover:bg-cyan-accent/5 transition-all group"
                        title={social.label}
                      >
                        {social.icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* B. The Article Body (55%) */}
            <article className="lg:col-span-7">
              <div className="max-w-prose mx-auto text-[#D1D5DB] leading-relaxed space-y-8 text-lg">
                
                <section id="tong-quan" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-white mb-6">Tổng quan dự án</h2>
                  <p>
                    Trong bối cảnh thị trường thẩm mỹ viện (TMV) ngày càng cạnh tranh khốc liệt, việc duy trì một dòng khách hàng ổn định là bài toán sống còn. Đối tác của chúng tôi - một chuỗi TMV lớn tại TP.HCM - đã gặp phải tình trạng chi phí trên mỗi lượt khách hàng tiềm năng (CPL) tăng vọt lên mức không thể kiểm soát.
                  </p>
                  <p className="mt-4">
                    Vấn đề không chỉ nằm ở giá thầu, mà còn ở sự thiếu ổn định của hệ thống tài khoản quảng cáo cá nhân, thường xuyên bị "quét" và vô hiệu hóa ngay trong những giai đoạn cao điểm của chiến dịch.
                  </p>
                </section>

                <blockquote className="border-l-4 border-cyan-accent pl-8 py-4 my-12 bg-cyan-accent/5 rounded-r-2xl italic text-xl text-white">
                  "Chúng tôi đã thử qua rất nhiều Agency, nhưng vấn đề tài khoản chết vẫn luôn là rào cản lớn nhất khiến chiến dịch không bao giờ đạt được điểm rơi phong độ."
                </blockquote>

                <section id="thach-thuc" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-white mb-6">Thách thức & Bão quét</h2>
                  <p>
                    Tháng 11/2025, Meta thực hiện một đợt cập nhật thuật toán lớn nhắm vào các ngành hàng nhạy cảm như thẩm mỹ và thực phẩm chức năng. Kết quả là:
                  </p>
                  <ul className="space-y-4 my-8">
                    {[
                      "Tỷ lệ tài khoản bị vô hiệu hóa tăng 300%.",
                      "Giá CPM (chi phí cho 1000 lượt hiển thị) tăng gấp đôi do cạnh tranh.",
                      "Nội dung quảng cáo bị kiểm duyệt gắt gao hơn, dễ bị đánh vi phạm chính sách."
                    ].map((text, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={20} className="text-cyan-accent shrink-0 mt-1" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Data/Stats Box */}
                <div className="p-8 glass-card border-cyan-accent/20 bg-cyan-accent/5 my-12 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-accent/10 blur-3xl -z-10" />
                  <h4 className="text-xs font-black uppercase tracking-widest text-cyan-accent mb-8">Chỉ số tăng trưởng đột phá</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <span className="text-5xl font-black text-white block mb-2 tracking-tighter group-hover:text-cyan-accent transition-colors">
                        -50%
                      </span>
                      <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Giảm Chi Phí CPA</span>
                    </div>
                    <div>
                      <span className="text-5xl font-black text-white block mb-2 tracking-tighter group-hover:text-cyan-accent transition-colors">
                        +300%
                      </span>
                      <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Tăng Chỉ Số ROAS</span>
                    </div>
                  </div>
                </div>

                <section id="giai-phap" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-white mb-6">Giải pháp tối ưu CPA</h2>
                  <p>
                    Keycee Media đã can thiệp bằng một lộ trình 3 bước quyết liệt:
                  </p>
                  <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Chuyển đổi sang hệ thống Agency Invoice</h3>
                  <p>
                    Thay vì sử dụng tài khoản cá nhân, chúng tôi cấp hệ thống tài khoản Agency Invoice (No Limit) với độ tin cậy cao nhất từ Meta. Điều này giúp chiến dịch chạy xuyên suốt 24/7 mà không lo bị gián đoạn bởi các đợt quét.
                  </p>
                  
                  {/* Inline CTA */}
                  <div className="my-12 p-8 rounded-2xl bg-linear-to-br from-cyan-accent to-purple-accent p-[1px] glow-cyan">
                    <div className="bg-[#050505] rounded-[15px] p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="space-y-2">
                        <h4 className="text-xl font-bold text-white">Đang gặp tình trạng chết tài khoản tương tự?</h4>
                        <p className="text-sm text-gray-400">Nhận ngay giải pháp tài khoản Agency Invoice ổn định nhất thị trường.</p>
                      </div>
                      <Link 
                        to="/book-demo" 
                        className="px-8 py-4 bg-cyan-accent text-black font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-all whitespace-nowrap"
                      >
                        Nhận Tài Khoản Ngay <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Creative Testing Framework</h3>
                  <p>
                    Chúng tôi triển khai hơn 50 mẫu quảng cáo video ngắn (Short-form) tập trung vào kết quả thực tế của khách hàng thay vì các hình ảnh đồ họa bóng bẩy. Thuật toán AI của Meta ưu tiên những nội dung có tỷ lệ giữ chân người dùng cao.
                  </p>
                </section>

                <section id="ket-qua" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-white mb-6">Kết quả thực tế</h2>
                  <p>
                    Sau 45 ngày triển khai, các con số đã nói lên tất cả:
                  </p>
                  <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 my-8">
                    <img 
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" 
                      alt="Data Result" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p>
                    Doanh thu từ kênh Facebook Ads tăng trưởng 2.5 lần, trong khi tổng ngân sách quảng cáo chỉ tăng 20%. Đây là minh chứng cho việc tối ưu hiệu quả thay vì chỉ đơn thuần là tăng chi tiêu.
                  </p>
                </section>

                <section id="bai-hoc" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-white mb-6">Bài học kinh nghiệm</h2>
                  <p>
                    Thành công của dự án này đến từ sự kết hợp giữa kỹ thuật (Tài khoản Agency) và nội dung (Creative Testing). Trong kỷ nguyên AI, việc cung cấp cho thuật toán những dữ liệu sạch và nội dung hấp dẫn là chìa khóa duy nhất để chiến thắng.
                  </p>
                </section>
              </div>

              {/* Author Bio Box */}
              <div className="mt-20 p-8 glass-card border-white/5 bg-white/5 flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-white/10">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Author" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-xl font-bold mb-2">Lê Văn Cường</h4>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                    Founder & CEO tại Keycee Media. Chuyên gia với hơn 8 năm kinh nghiệm trong lĩnh vực Performance Marketing, đã trực tiếp tư vấn và triển khai ngân sách hơn 100 tỷ VNĐ cho các thương hiệu lớn.
                  </p>
                  <button className="px-6 py-2 border border-cyan-accent/30 text-cyan-accent text-xs font-bold rounded-lg hover:bg-cyan-accent hover:text-black transition-all">
                    Theo dõi chuyên gia
                  </button>
                </div>
              </div>

              {/* Tag Cloud */}
              <div className="mt-12 flex flex-wrap gap-3">
                {["#FacebookAds", "#ScaleNganSach", "#AgencyAccount", "#TMVMarketing", "#CaseStudy"].map((tag) => (
                  <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-400 hover:text-cyan-accent hover:border-cyan-accent/30 cursor-pointer transition-all">
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            {/* C. Right Sticky Sidebar (25%) */}
            <aside className="lg:col-span-3">
              <div className="sticky top-32 space-y-8">
                
                {/* Lead Magnet Card */}
                <div className="p-8 glass-card border-cyan-accent/30 bg-linear-to-br from-cyan-accent/10 to-transparent relative overflow-hidden group">
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-accent/20 blur-[50px] rounded-full" />
                  <Download className="text-cyan-accent mb-6 group-hover:scale-110 transition-transform" size={32} />
                  <h4 className="text-xl font-bold mb-4">Tải Checklist Tối Ưu ROAS 2026</h4>
                  <p className="text-sm text-gray-400 mb-6">Bộ tài liệu độc quyền giúp bạn kiểm soát chi phí và tăng tỷ lệ chuyển đổi ngay lập tức.</p>
                  <div className="space-y-3">
                    <input 
                      type="email" 
                      placeholder="Email của bạn"
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all text-sm"
                    />
                    <button className="w-full py-4 bg-cyan-accent text-black font-black uppercase tracking-widest text-[10px] rounded-xl glow-cyan hover:scale-[1.02] transition-all">
                      Tải Tài Liệu
                    </button>
                  </div>
                </div>

                {/* Service Banner */}
                <div className="p-8 glass-card border-purple-accent/30 bg-linear-to-br from-purple-accent/10 to-transparent relative overflow-hidden group">
                  <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-purple-accent/20 blur-[50px] rounded-full" />
                  <Zap className="text-purple-accent mb-6 group-hover:scale-110 transition-transform" size={32} />
                  <h4 className="text-xl font-bold mb-4">Giải pháp Performance Marketing Tổng Thể</h4>
                  <p className="text-sm text-gray-400 mb-8">X3 Doanh Thu Hôm Nay với lộ trình may đo riêng cho doanh nghiệp của bạn.</p>
                  <Link 
                    to="/book-demo" 
                    className="w-full py-4 border border-purple-accent/50 text-purple-accent font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-purple-accent hover:text-white transition-all"
                  >
                    Book Demo <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles Grid */}
          <section className="mt-32 pt-20 border-t border-white/5">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold">Đọc Tiếp Các Case Study Khác</h2>
              <Link to="/blog" className="text-cyan-accent font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Xem tất cả <ArrowRight size={18} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {RELATED_POSTS.map((post) => (
                <Link 
                  key={post.id} 
                  to={`/blog/${post.id}`}
                  className="group"
                >
                  <div className="glass-card border-white/10 bg-card/20 overflow-hidden h-full flex flex-col group-hover:border-cyan-accent/30 group-hover:glow-cyan transition-all duration-500">
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-cyan-accent text-[10px] font-black uppercase tracking-widest rounded-full border border-cyan-accent/30">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-lg font-bold mb-4 line-clamp-2 group-hover:text-cyan-accent transition-colors">
                        {post.title}
                      </h3>
                      <div className="mt-auto pt-4 flex items-center justify-between text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                        <span>{post.date}</span>
                        <span className="flex items-center gap-1 text-cyan-accent group-hover:gap-2 transition-all">
                          Xem thêm <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
