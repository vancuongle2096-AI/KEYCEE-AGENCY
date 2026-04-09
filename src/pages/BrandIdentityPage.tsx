import { motion } from "motion/react";
import React from "react";
import { 
  Palette, 
  Layout, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  PenTool, 
  Image,
  Zap,
  Layers,
  Monitor,
  Smartphone
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const breadcrumbs = [
  { label: "Trang chủ", path: "/" },
  { label: "Dịch vụ", path: "/services" },
  { label: "Thiết Kế Thương Hiệu", path: "/services/brand-identity" },
];

const painPoints = [
  { text: "Logo lỗi thời, không phản ánh đúng giá trị doanh nghiệp", icon: <XCircle className="text-red-500" /> },
  { text: "Hình ảnh quảng cáo rời rạc, thiếu nhất quán", icon: <XCircle className="text-red-500" /> },
  { text: "Không có bộ nhận diện chuẩn, khó nhận biết thương hiệu", icon: <XCircle className="text-red-500" /> },
];

const solutions = [
  { text: "Thiết kế Logo & Brand Identity chuyên nghiệp, hiện đại", icon: <CheckCircle2 className="text-cyan-accent" /> },
  { text: "Tạo sự nhất quán trên mọi điểm chạm khách hàng", icon: <CheckCircle2 className="text-cyan-accent" /> },
  { text: "Hình ảnh mang đậm bản sắc và câu chuyện thương hiệu", icon: <CheckCircle2 className="text-cyan-accent" /> },
];

const deliverables = [
  { title: "Thiết Kế Logo & Slogan", icon: <PenTool size={32} /> },
  { title: "Bộ Nhận Diện Văn Phòng (Namecard, Letterhead...)", icon: <Layers size={32} /> },
  { title: "Thiết Kế Banner & Poster Quảng Cáo", icon: <Image size={32} /> },
  { title: "Giao Diện Website & Landing Page (UI/UX)", icon: <Monitor size={32} /> },
  { title: "Hình Ảnh Social Media (Cover, Post...)", icon: <Smartphone size={32} /> },
  { title: "Brand Guidelines (Cẩm Nang Thương Hiệu)", icon: <Layout size={32} /> },
];

export default function BrandIdentityPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-accent selection:text-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-accent/20 blur-[120px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto px-6">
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
                Thiết Kế <br />
                <span className="text-cyan-accent">Bản Sắc Thương Hiệu</span>
              </h1>
              <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
                Thương hiệu của bạn không chỉ là một cái tên, đó là một trải nghiệm. Chúng tôi giúp bạn tạo dựng hình ảnh chuyên nghiệp, khác biệt và khắc sâu vào tâm trí khách hàng.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact"
                  className="px-8 py-4 bg-cyan-accent text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all glow-cyan"
                >
                  Bắt Đầu Thiết Kế <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square glass-card rounded-3xl overflow-hidden flex items-center justify-center p-8 glow-cyan">
                <div className="text-center space-y-6">
                  <Palette size={64} className="text-cyan-accent mx-auto" />
                  <div className="text-4xl font-black">BRAND DESIGN</div>
                  <div className="text-gray-400 uppercase tracking-widest text-xs">Identity • Visual • Story</div>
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 glass-card border-red-500/10 relative overflow-hidden"
            >
              <h3 className="text-2xl font-bold mb-8 text-red-500">Thương hiệu của bạn?</h3>
              <ul className="space-y-6">
                {painPoints.map((p, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-400">
                    <span className="mt-1">{p.icon}</span>
                    <span className="text-lg">{p.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 glass-card border-cyan-accent/30 relative overflow-hidden glow-cyan"
            >
              <h3 className="text-2xl font-bold mb-8 text-cyan-accent">Giải pháp Keycee</h3>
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

      {/* Deliverables */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Sản Phẩm Bàn Giao</h2>
            <div className="w-24 h-1 bg-cyan-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-8 glass-card group transition-all hover:border-cyan-accent/30"
              >
                <div className="mb-6 text-cyan-accent group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold leading-tight">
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
