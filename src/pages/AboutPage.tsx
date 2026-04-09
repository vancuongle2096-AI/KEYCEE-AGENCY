import { motion } from "motion/react";
import { 
  Target, 
  ShieldCheck, 
  Zap, 
  Users, 
  MapPin, 
  Phone, 
  Building2, 
  ArrowRight,
  CheckCircle2,
  Award,
  Globe,
  Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stats = [
  { label: "Ngân sách quản lý hàng tháng", value: "10 Tỷ+" },
  { label: "Tài khoản QC an toàn", value: "3,000+" },
  { label: "Thương hiệu đồng hành", value: "500+" },
  { label: "Hợp lệ hóa đơn VAT", value: "100%" },
];

const values = [
  {
    title: "Thực Chiến (Pragmatic)",
    desc: "Nói không với đốt tiền. Mọi chiến dịch đều hướng tới CPA thấp nhất và ROAS cao nhất.",
    icon: <Target className="text-cyan-accent" size={32} />,
  },
  {
    title: "Minh Bạch (Transparent)",
    desc: "Báo cáo số liệu realtime. Hỗ trợ xuất hóa đơn VAT 100% hợp lệ pháp lý cho mọi ngân sách.",
    icon: <ShieldCheck className="text-cyan-accent" size={32} />,
  },
  {
    title: "Tốc Độ (Speed)",
    desc: "Xử lý sự cố tài khoản, kháng nghị fanpage và cung cấp tài khoản Invoice ưu tiên trong 24h.",
    icon: <Zap className="text-cyan-accent" size={32} />,
  },
];

const team = [
  {
    name: "Lê Văn Cường",
    role: "CEO & Founder",
    bio: "Hơn 10 năm kinh nghiệm trong lĩnh vực Digital Marketing và phát triển ứng dụng. Chuyên gia tối ưu hóa hiệu suất chiến dịch cho các tập đoàn lớn.",
    featured: true,
  },
  {
    name: "Nguyễn Minh Anh",
    role: "Head of Performance",
    bio: "Chuyên gia tối ưu hóa chuyển đổi đa kênh với hơn 7 năm kinh nghiệm thực chiến.",
    featured: false,
  },
  {
    name: "Trần Hoàng Nam",
    role: "Creative Director",
    bio: "Người đứng sau những kịch bản viral và bộ nhận diện thương hiệu triệu view.",
    featured: false,
  },
  {
    name: "Phạm Thu Thảo",
    role: "Technical Lead",
    bio: "Chuyên gia xử lý hạ tầng tracking và tích hợp hệ thống dữ liệu realtime.",
    featured: false,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-accent selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(138,43,226,0.05)_0%,transparent_70%)] -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Không Chỉ Là Agency, <br />
              Chúng Tôi Là <span className="text-cyan-accent">Đối Tác Tăng Trưởng</span>.
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              Hơn 10 năm kinh nghiệm đồng hành cùng doanh nghiệp Việt, biến dữ liệu thành doanh thu thực tế và bền vững.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all">
              <div className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500 glow-cyan">
                  <Award size={20} />
                </div>
                <span className="text-sm font-bold tracking-widest uppercase">Meta Business Partner</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 glow-cyan">
                  <Globe size={20} />
                </div>
                <span className="text-sm font-bold tracking-widest uppercase">Google Partner</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white glow-cyan">
                  <Briefcase size={20} />
                </div>
                <span className="text-sm font-bold tracking-widest uppercase">TikTok Shop Partner</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Proof by Numbers */}
      <section className="py-20 relative border-y border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-purple-accent/5 blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-bold text-cyan-accent mb-2 glow-cyan">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm font-bold uppercase tracking-widest text-gray-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Triết Lý Vận Hành</h2>
            <div className="w-24 h-1 bg-cyan-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, borderColor: "rgba(0, 240, 255, 0.3)" }}
                className="p-10 glass-card group transition-all"
              >
                <div className="mb-8 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-accent transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Đội Ngũ Chuyên Gia</h2>
            <div className="w-24 h-1 bg-cyan-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`glass-card p-8 flex flex-col gap-8 items-center ${
                  member.featured 
                    ? "md:col-span-12 md:flex-row md:items-start border-cyan-accent/30" 
                    : "md:col-span-4 text-center"
                }`}
              >
                <div className="relative shrink-0">
                  <div className={`w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 ${
                    member.featured ? "border-cyan-accent glow-cyan" : "border-white/10"
                  }`}>
                    <img 
                      src={`https://picsum.photos/seed/${member.name}/400/400`} 
                      alt={member.name}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {member.featured && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-cyan-accent text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                      Founder
                    </div>
                  )}
                </div>
                
                <div className={member.featured ? "md:text-left text-center" : "text-center"}>
                  <h3 className={`text-2xl font-bold mb-1 ${member.featured ? "text-cyan-accent" : ""}`}>
                    {member.name}
                  </h3>
                  <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
                    {member.role}
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Physical & Legal Footprint */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Map Side */}
            <div className="h-[500px] glass-card relative overflow-hidden group rounded-3xl border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.9738790034594!2d106.68420845268132!3d10.889589569585041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f43798634df%3A0x2c670f0f206d7101!2sKeyCee%20Media!5e0!3m2!1svi!2s!4v1774314793985!5m2!1svi!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              ></iframe>
              {/* Address Overlay */}
              <div className="absolute bottom-6 left-6 p-4 glass-card bg-black/60 backdrop-blur-md border border-white/10 pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-accent block mb-1">Trụ sở chính</span>
                <span className="text-sm font-bold block">14/2A, Thạnh Lộc 47, Quận 12, HCM</span>
              </div>
            </div>

            {/* Company ID Card Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 glass-card border-cyan-accent/20 relative overflow-hidden glow-cyan"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Building2 size={120} />
              </div>
              
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Building2 className="text-cyan-accent" /> Trụ Sở Chi Nhánh
              </h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-cyan-accent">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Địa chỉ</h4>
                    <p className="text-lg">14/2A, Thạnh Lộc 47, Phường An Phú Đông, Quận 12, TP. Hồ Chí Minh</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-cyan-accent">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Thông tin pháp lý</h4>
                    <p className="text-lg">Công ty TNHH Truyền thông và Thương mại Keycee</p>
                    <p className="text-sm text-gray-500">MST: 031xxxxxxx</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-cyan-accent">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Liên hệ trực tiếp</h4>
                    <p className="text-2xl font-bold text-cyan-accent tracking-tighter">07.0474.0474</p>
                    <p className="text-sm text-gray-500">Hotline / Zalo hỗ trợ 24/7</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-accent/5 to-transparent -z-10" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-16 glass-card border-cyan-accent/30 glow-cyan"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Sẵn sàng để bứt phá?</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Hãy để đội ngũ chuyên gia của chúng tôi tư vấn lộ trình tăng trưởng tối ưu nhất cho doanh nghiệp của bạn.
            </p>
            <Link 
              to="/contact"
              className="inline-flex items-center gap-3 px-10 py-5 bg-cyan-accent text-black font-bold rounded-2xl text-xl hover:scale-105 active:scale-95 transition-all glow-cyan animate-pulse"
            >
              Bắt Đầu Chiến Dịch Của Bạn Hôm Nay <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
