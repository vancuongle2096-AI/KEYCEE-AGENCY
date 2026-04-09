import { motion, useScroll, useSpring, useTransform } from "motion/react";
import React, { useState, useEffect, useRef } from "react";
import { 
  Target, 
  Search, 
  Radar, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  FileText, 
  LayoutDashboard, 
  PieChart, 
  Zap,
  MousePointer2,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  Rocket,
  Layers,
  Monitor
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const breadcrumbs = [
  { label: "Trang chủ", path: "/" },
  { label: "Dịch vụ", path: "/services" },
  { label: "Thực Thi Quảng Cáo", path: "/services/performance-ads" },
];

const painPoints = [
  { text: "Chi phí quảng cáo ngày càng đắt đỏ, không ra đơn", icon: <XCircle className="text-red-500" /> },
  { text: "Tài khoản quảng cáo thường xuyên bị khóa, vô hiệu hóa", icon: <XCircle className="text-red-500" /> },
  { text: "Không biết tối ưu tệp khách hàng, lãng phí ngân sách", icon: <XCircle className="text-red-500" /> },
];

const solutions = [
  { text: "Tối ưu hóa chuyển đổi (Conversion Rate Optimization)", icon: <CheckCircle2 className="text-cyan-accent" /> },
  { text: "Hệ thống tài khoản Agency uy tín, ổn định", icon: <CheckCircle2 className="text-cyan-accent" /> },
  { text: "A/B Testing liên tục để tìm ra thông điệp hiệu quả nhất", icon: <CheckCircle2 className="text-cyan-accent" /> },
];

const platforms = [
  { 
    name: "Facebook Ads", 
    logo: "https://api.iconify.design/logos:facebook.svg", 
    color: "from-[#1877F2]/20 to-[#1877F2]/5",
    border: "border-[#1877F2]/30"
  },
  { 
    name: "Google Ads", 
    logo: "https://api.iconify.design/logos:google-icon.svg", 
    color: "from-[#4285F4]/20 to-[#EA4335]/10",
    border: "border-white/10"
  },
  { 
    name: "TikTok Ads", 
    logo: "https://api.iconify.design/logos:tiktok-icon.svg", 
    color: "from-black to-gray-900",
    border: "border-white/10"
  },
  { 
    name: "Shopee Ads", 
    logo: "https://api.iconify.design/logos:shopee.svg", 
    color: "from-[#EE4D2D]/20 to-[#EE4D2D]/5",
    border: "border-[#EE4D2D]/30"
  },
  { 
    name: "Lazada Ads", 
    logo: "https://api.iconify.design/logos:lazada.svg", 
    color: "from-[#000083]/20 to-[#F51480]/10",
    border: "border-white/10"
  },
];

const steps = [
  {
    title: "Setup & Tracking",
    desc: "Thiết lập tài khoản, cài đặt Pixel, API Conversion và hệ thống đo lường chuẩn xác.",
    icon: <Monitor size={24} />,
    color: "cyan"
  },
  {
    title: "Creative Strategy",
    desc: "Sản xuất nội dung, hình ảnh, video ngắn đánh đúng tâm lý khách hàng mục tiêu.",
    icon: <Layers size={24} />,
    color: "cyan"
  },
  {
    title: "Testing & Launch",
    desc: "Triển khai chiến dịch thử nghiệm đa tệp, đa thông điệp để tìm 'Winner'.",
    icon: <Rocket size={24} />,
    color: "cyan"
  },
  {
    title: "Optimization & Scale",
    desc: "Tối ưu hóa chi phí trên mỗi đơn hàng (CPO) và tăng quy mô ngân sách hiệu quả.",
    icon: <TrendingUp size={24} />,
    color: "cyan"
  }
];

const deliverables = [
  { title: "Hệ Thống Tài Khoản Quảng Cáo Agency", icon: <ShieldCheck size={32} /> },
  { title: "Bộ Creative (Video/Image) Chuẩn Chuyển Đổi", icon: <Zap size={32} /> },
  { title: "Báo Cáo Hiệu Suất Realtime (Google Looker Studio)", icon: <BarChart3 size={32} /> },
  { title: "Kế Hoạch Tăng Trưởng & Scaling Ngân Sách", icon: <TrendingUp size={32} /> },
  { title: "Tối Ưu Landing Page & Phễu Chuyển Đổi", icon: <MousePointer2 size={32} /> },
  { title: "Phân Tích Đối Thủ & Xu Hướng Thị Trường", icon: <Search size={32} /> },
];

export default function PerformanceAdsPage() {
  const [activeStep, setActiveStep] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-accent selection:text-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-accent/20 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-accent/10 blur-[120px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 mb-8">
            {breadcrumbs.map((b, i) => (
              <React.Fragment key={i}>
                <Link to={b.path} className="hover:text-cyan-accent transition-colors">
                  {b.label}
                </Link>
                {i < breadcrumbs.length - 1 && <ChevronRight size={12} />}
              </React.Fragment>
            ))}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
                Thực Thi Quảng Cáo <br />
                <span className="text-cyan-accent">Đa Nền Tảng</span>
              </h1>
              <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
                Chúng tôi không chỉ "chạy ads", chúng tôi tối ưu hóa lợi nhuận. Tiếp cận đúng khách hàng, đúng thời điểm, trên mọi nền tảng hot nhất hiện nay.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact"
                  className="px-8 py-4 bg-cyan-accent text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all glow-cyan"
                >
                  Bắt Đầu Chiến Dịch Ngay <ArrowRight size={18} />
                </Link>
                <a 
                  href="tel:0704740474"
                  className="px-8 py-4 border border-white/10 hover:border-cyan-accent/50 font-bold rounded-xl transition-all text-center"
                >
                  Gọi Tư Vấn: 07.0474.0474
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square glass-card rounded-3xl overflow-hidden flex items-center justify-center p-8 glow-cyan">
                <div className="w-full h-full relative flex flex-col gap-6">
                  {/* Platform Icons Floating */}
                  <div className="grid grid-cols-3 gap-4">
                    {platforms.map((p, i) => (
                      <motion.div
                        key={i}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className={`aspect-square rounded-2xl bg-linear-to-br ${p.color} border ${p.border} flex items-center justify-center p-4 shadow-lg group`}
                      >
                        <img 
                          src={p.logo} 
                          alt={p.name} 
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              const span = document.createElement('span');
                              span.className = 'text-[10px] font-bold text-gray-500 uppercase text-center';
                              span.innerText = p.name.split(' ')[0];
                              parent.appendChild(span);
                            }
                          }}
                        />
                      </motion.div>
                    ))}
                    <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <TrendingUp className="text-cyan-accent" />
                    </div>
                  </div>
                  
                  {/* Stats Bar */}
                  <div className="space-y-4">
                    <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "85%" }}
                        transition={{ delay: 1, duration: 1.5 }}
                        className="h-full bg-cyan-accent glow-cyan"
                      />
                    </div>
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                      <span>ROI Optimization</span>
                      <span className="text-cyan-accent">85% Increase</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution */}
      <section className="py-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pain Points */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 glass-card border-red-500/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-red-500/50 to-transparent" />
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">!</span>
                Khó khăn thường gặp
              </h3>
              <ul className="space-y-6">
                {painPoints.map((p, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-400">
                    <span className="mt-1">{p.icon}</span>
                    <span className="text-lg">{p.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Solution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 glass-card border-cyan-accent/30 relative overflow-hidden glow-cyan"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-cyan-accent to-transparent" />
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-cyan-accent/10 flex items-center justify-center text-cyan-accent">✓</span>
                Thực thi bởi Keycee
              </h3>
              <ul className="space-y-6">
                {solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-1">{s.icon}</span>
                    <span className="text-lg text-white">{s.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Lộ Trình Triển Khai Ads</h2>
            <div className="w-24 h-1 bg-cyan-accent mx-auto rounded-full" />
          </div>

          <div ref={timelineRef} className="relative max-w-4xl mx-auto">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2">
              <motion.div 
                style={{ scaleY }}
                className="absolute top-0 left-0 w-full h-full bg-cyan-accent origin-top glow-cyan"
              />
            </div>

            <div className="space-y-24">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  onViewportEnter={() => setActiveStep(i)}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-12 ${
                    i % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#050505] border-2 border-white/10 flex items-center justify-center z-10 transition-all duration-500 group">
                    <div className={`transition-all duration-500 ${activeStep >= i ? "text-cyan-accent scale-110" : "text-gray-600"}`}>
                      {step.icon}
                    </div>
                  </div>

                  <div className="flex-1 pl-20 md:pl-0">
                    <div className={`p-8 glass-card transition-all duration-500 ${
                      activeStep >= i ? "border-cyan-accent/30 glow-cyan" : "opacity-50"
                    }`}>
                      <span className="text-xs font-bold text-cyan-accent uppercase tracking-widest mb-2 block">Giai đoạn 0{i + 1}</span>
                      <h4 className="text-2xl font-bold mb-3">{step.title}</h4>
                      <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="py-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Cam Kết Đầu Ra</h2>
            <div className="w-24 h-1 bg-cyan-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, borderColor: "rgba(0, 240, 255, 0.3)" }}
                className="p-8 glass-card group transition-all"
              >
                <div className="mb-6 text-cyan-accent group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold leading-tight group-hover:text-cyan-accent transition-colors">
                  {item.title}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
