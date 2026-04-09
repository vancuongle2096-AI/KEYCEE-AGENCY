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
  Map, 
  LayoutDashboard, 
  PieChart, 
  Users, 
  Zap,
  MousePointer2,
  Calendar,
  Mail,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const breadcrumbs = [
  { label: "Trang chủ", path: "/" },
  { label: "Dịch vụ", path: "/services" },
  { label: "Tư Vấn Chiến Lược", path: "/services/marketing-strategy" },
];

const painPoints = [
  { text: "Chạy Ads không ra đơn, chi phí CPL quá cao", icon: <XCircle className="text-red-500" /> },
  { text: "Thông điệp rời rạc, không nhất quán trên các kênh", icon: <XCircle className="text-red-500" /> },
  { text: "Không đo lường được hiệu quả thực tế từ từng đồng ROI", icon: <XCircle className="text-red-500" /> },
];

const solutions = [
  { text: "Phễu chuyển đổi đa kênh tối ưu hành trình khách hàng", icon: <CheckCircle2 className="text-cyan-accent" /> },
  { text: "Định vị thương hiệu sắc nét, tạo lợi thế cạnh tranh", icon: <CheckCircle2 className="text-cyan-accent" /> },
  { text: "Hệ thống tracking realtime, báo cáo dữ liệu minh bạch", icon: <CheckCircle2 className="text-cyan-accent" /> },
];

const steps = [
  {
    title: "Audit (Khám sức khỏe)",
    desc: "Phân tích toàn diện tài nguyên hiện tại và đối thủ",
    icon: <Search size={24} />,
    color: "cyan"
  },
  {
    title: "Research (Nghiên cứu)",
    desc: "Đào sâu Insight khách hàng và bản đồ thị trường",
    icon: <Radar size={24} />,
    color: "cyan"
  },
  {
    title: "Master Plan (Lên chiến lược)",
    desc: "Xây dựng Media Plan 6 tháng và phễu nội dung",
    icon: <Map size={24} />,
    color: "cyan"
  },
  {
    title: "Execute & Tracking (Thực thi & Đo lường)",
    desc: "Thiết lập bộ chỉ số KPI và Dashboard theo dõi",
    icon: <Target size={24} />,
    color: "cyan"
  }
];

const deliverables = [
  { title: "Bản Đồ Hành Trình Khách Hàng (Customer Journey)", icon: <MousePointer2 size={32} /> },
  { title: "Bộ Tài Liệu Định Vị Thương Hiệu & USP", icon: <Zap size={32} /> },
  { title: "Bảng Ngân Sách & Media Plan Chi Tiết", icon: <PieChart size={32} /> },
  { title: "Hệ Thống Tracking & Dashboard Realtime", icon: <LayoutDashboard size={32} /> },
  { title: "Kế Hoạch Nội Dung & Creative Direction", icon: <FileText size={32} /> },
  { title: "Phân Tích Chân Dung Khách Hàng Mục Tiêu", icon: <Users size={32} /> },
];

export default function MarketingStrategyPage() {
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
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-accent/20 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-accent/10 blur-[120px] rounded-full -z-10" />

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
                Kiến Tạo Bản Đồ <br />
                <span className="text-cyan-accent">Tăng Trưởng</span> Bền Vững
              </h1>
              <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
                Ngừng đốt tiền vào quảng cáo mù quáng. Chúng tôi thiết kế chiến lược Marketing dựa trên 100% dữ liệu thực tế để tối ưu từng đồng ROI của bạn.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/book-demo"
                  className="px-8 py-4 bg-cyan-accent text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all glow-cyan"
                >
                  Đặt Lịch Phân Tích Kênh Miễn Phí <ArrowRight size={18} />
                </Link>
                <button className="px-8 py-4 border border-white/10 hover:border-cyan-accent/50 font-bold rounded-xl transition-all">
                  Xem Báo Cáo Mẫu
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square glass-card rounded-3xl overflow-hidden flex items-center justify-center p-8 glow-cyan">
                {/* Abstract Data Dashboard Placeholder */}
                <div className="w-full h-full relative flex flex-col gap-4">
                  <div className="h-1/3 w-full bg-white/5 rounded-2xl flex items-end p-4 gap-2">
                    {[40, 70, 45, 90, 65, 80, 50, 85].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                        className="flex-1 bg-cyan-accent/40 rounded-t-sm"
                      />
                    ))}
                  </div>
                  <div className="flex gap-4 flex-1">
                    <div className="flex-1 bg-white/5 rounded-2xl p-4 flex flex-col justify-between">
                      <div className="w-8 h-8 rounded-full bg-purple-accent/20 flex items-center justify-center">
                        <Zap size={16} className="text-purple-accent" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 w-12 bg-white/10 rounded-full" />
                        <div className="h-4 w-20 bg-cyan-accent rounded-full" />
                      </div>
                    </div>
                    <div className="flex-1 bg-white/5 rounded-2xl p-4 flex flex-col justify-between">
                      <div className="w-8 h-8 rounded-full bg-cyan-accent/20 flex items-center justify-center">
                        <Target size={16} className="text-cyan-accent" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 w-12 bg-white/10 rounded-full" />
                        <div className="h-4 w-20 bg-white/20 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-cyan-accent/20 blur-3xl -z-10" />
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
                Nỗi đau doanh nghiệp
              </h3>
              <ul className="space-y-6">
                {painPoints.map((p, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-400">
                    <span className="mt-1">{p.icon}</span>
                    <span className="text-lg">{p.text}</span>
                  </li>
                ))}
              </ul>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-500/5 blur-3xl rounded-full" />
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
                Giải pháp Keycee
              </h3>
              <ul className="space-y-6">
                {solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-1">{s.icon}</span>
                    <span className="text-lg text-white">{s.text}</span>
                  </li>
                ))}
              </ul>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-accent/10 blur-3xl rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategy Framework - Timeline */}
      <section className="py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Quy Trình Triển Khai Chiến Lược</h2>
            <div className="w-24 h-1 bg-cyan-accent mx-auto rounded-full" />
          </div>

          <div ref={timelineRef} className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2">
              <motion.div 
                style={{ scaleY }}
                className="absolute top-0 left-0 w-full h-full bg-cyan-accent origin-top glow-cyan"
              />
            </div>

            {/* Steps */}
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
                  {/* Icon Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#050505] border-2 border-white/10 flex items-center justify-center z-10 transition-all duration-500 group">
                    <div className={`transition-all duration-500 ${activeStep >= i ? "text-cyan-accent scale-110" : "text-gray-600"}`}>
                      {step.icon}
                    </div>
                    {activeStep >= i && (
                      <div className="absolute inset-0 rounded-full border-2 border-cyan-accent animate-ping opacity-20" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pl-20 md:pl-0">
                    <div className={`p-8 glass-card transition-all duration-500 ${
                      activeStep >= i ? "border-cyan-accent/30 glow-cyan" : "opacity-50"
                    }`}>
                      <span className="text-xs font-bold text-cyan-accent uppercase tracking-widest mb-2 block">Step 0{i + 1}</span>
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
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Bạn Nhận Được Gì Sau Gói Tư Vấn?</h2>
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

      {/* Sticky Conversion Sidebar (Desktop) / Bottom Bar (Mobile) */}
      <div className="hidden lg:block fixed top-1/2 right-8 -translate-y-1/2 w-80 z-40">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-8 glass-card glow-cyan border-cyan-accent/20 bg-background/80 backdrop-blur-xl"
        >
          <h4 className="text-xl font-bold mb-6">Sẵn sàng đột phá doanh thu?</h4>
          <form className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Ngân sách dự kiến</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors appearance-none text-sm">
                <option className="bg-card">Dưới 50 triệu</option>
                <option className="bg-card">50 - 200 triệu</option>
                <option className="bg-card">200 - 500 triệu</option>
                <option className="bg-card">Trên 500 triệu</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email liên hệ</label>
              <input 
                type="email" 
                placeholder="name@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors text-sm"
              />
            </div>
            <button className="w-full py-4 bg-cyan-accent text-black font-bold rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all glow-cyan animate-pulse">
              Nhận Tư Vấn Cấp Cao
            </button>
          </form>
          <p className="mt-4 text-[10px] text-center text-gray-500">Cam kết bảo mật thông tin 100%</p>
        </motion.div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-white/10 z-50">
        <Link 
          to="/book-demo"
          className="w-full py-4 bg-cyan-accent text-black font-bold rounded-xl flex items-center justify-center gap-2 glow-cyan"
        >
          Nhận Tư Vấn Cấp Cao <Zap size={18} />
        </Link>
      </div>

      <Footer />
    </div>
  );
}
