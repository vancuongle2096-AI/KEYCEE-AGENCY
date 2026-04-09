import { motion } from "motion/react";
import { 
  Rocket, 
  TrendingUp, 
  ShieldCheck, 
  Video, 
  Target, 
  BarChart3, 
  Globe, 
  Zap,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: "01",
    title: "Tài Khoản Agency Invoice",
    desc: "Giải pháp tối ưu cho các doanh nghiệp chạy ngân sách lớn. Chúng tôi cung cấp tài khoản Agency (Facebook, Google, TikTok) với mức độ ưu tiên cao nhất, không giới hạn ngân sách ngày, và hỗ trợ kháng nghị trực tiếp từ đội ngũ kỹ thuật của nền tảng.",
    features: ["VAT 100% minh bạch", "Priority Support 24/7", "No Spending Limit"],
    icon: ShieldCheck,
    color: "cyan",
    path: "/services/agency-accounts"
  },
  {
    id: "02",
    title: "Performance Marketing",
    desc: "Chúng tôi không chỉ 'chạy ads', chúng tôi tối ưu doanh thu. Bằng cách kết hợp dữ liệu đa kênh và thuật toán máy học, Keycee giúp bạn đạt được KPI cam kết, giảm CPA và tối đa hóa ROAS bền vững.",
    features: ["Cam kết KPI doanh thu", "Tối ưu CPA/ROAS", "Đa kênh Meta/GG/TT"],
    icon: Rocket,
    color: "purple",
    path: "/services/performance-ads"
  },
  {
    id: "03",
    title: "Sản Xuất Video Ngắn",
    desc: "Trong kỷ nguyên video ngắn, nội dung là vua. Đội ngũ Creative của chúng tôi sản xuất hàng trăm video Reels/TikTok mỗi tháng dựa trên Insight khách hàng thực tế, giúp thương hiệu của bạn viral và chuyển đổi đơn hàng ngay lập tức.",
    features: ["Kịch bản Insight-driven", "Viral Content Strategy", "High-speed Production"],
    icon: Video,
    color: "cyan",
    path: "/services/video-production"
  },
  {
    id: "04",
    title: "Chiến Lược Thương Hiệu",
    desc: "Xây dựng nền móng vững chắc cho sự tăng trưởng. Từ định vị thương hiệu, thiết kế bộ nhận diện đến xây dựng câu chuyện thương hiệu (Brand Storytelling) giúp khách hàng không chỉ mua hàng mà còn yêu mến thương hiệu.",
    features: ["Brand Identity Design", "Positioning Strategy", "Brand Storytelling"],
    icon: Target,
    color: "purple",
    path: "/services/brand-identity"
  },
  {
    id: "05",
    title: "Tối Ưu Phễu Chuyển Đổi",
    desc: "Đừng lãng phí traffic. Chúng tôi thiết kế Landing Page và phễu bán hàng chuẩn UI/UX, kết hợp với các kỹ thuật Conversion Rate Optimization (CRO) để biến mỗi lượt click thành một khách hàng tiềm năng.",
    features: ["High-converting Landing Page", "A/B Testing & CRO", "User Journey Mapping"],
    icon: TrendingUp,
    color: "cyan",
    path: "/services/marketing-strategy"
  },
  {
    id: "06",
    title: "Data Analytics & Tracking",
    desc: "Dữ liệu là tài sản. Chúng tôi thiết lập hệ thống đo lường toàn diện từ GA4, GTM đến Server-side Tracking, giúp bạn nắm bắt chính xác hành vi khách hàng và đưa ra quyết định kinh doanh dựa trên con số thực.",
    features: ["Server-side Tracking", "Custom Dashboard", "Attribution Modeling"],
    icon: BarChart3,
    color: "purple",
    path: "/services/performance-ads"
  },
  {
    id: "07",
    title: "SEO & Content Marketing",
    desc: "Tăng trưởng traffic tự nhiên bền vững. Chúng tôi xây dựng hệ thống nội dung chuyên sâu, tối ưu hóa công cụ tìm kiếm giúp thương hiệu của bạn luôn xuất hiện ở vị trí dẫn đầu khi khách hàng có nhu cầu.",
    features: ["Technical SEO Audit", "Content Authority", "Backlink Strategy"],
    icon: Globe,
    color: "cyan",
    path: "/services/content-marketing"
  },
  {
    id: "08",
    title: "Automation Marketing",
    desc: "Tối ưu hóa vòng đời khách hàng. Hệ thống Automation qua Zalo OA, Email và Chatbot giúp bạn chăm sóc khách hàng tự động, cá nhân hóa trải nghiệm và tăng tỷ lệ mua lại (Retention Rate) lên gấp nhiều lần.",
    features: ["Zalo/Email Automation", "CRM Integration", "Personalized Flows"],
    icon: Zap,
    color: "purple",
    path: "/contact"
  }
];

export default function ServiceBlocks() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-[32px] overflow-hidden">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-10 md:p-16 bg-background hover:bg-card/40 transition-colors duration-500"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-start justify-between mb-12">
                  <div className={`w-16 h-16 rounded-2xl bg-card border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:glow-${service.color} transition-all duration-500`}>
                    <service.icon className={`text-${service.color}-accent`} size={32} />
                  </div>
                  <span className="text-4xl font-black text-white/5 group-hover:text-white/10 transition-colors font-mono">
                    {service.id}
                  </span>
                </div>
                
                <div className="space-y-6 flex-grow">
                  <h3 className="text-2xl md:text-3xl font-bold group-hover:text-cyan-accent transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed group-hover:text-gray-300 transition-colors">
                    {service.desc}
                  </p>
                  
                  <ul className="flex flex-wrap gap-3 pt-4">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:border-cyan-accent/30 group-hover:text-cyan-accent transition-colors">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5">
                  <Link 
                    to={service.path} 
                    className={`inline-flex items-center gap-3 text-xs font-black uppercase tracking-widest text-${service.color}-accent hover:gap-5 transition-all`}
                  >
                    Nhận tư vấn chi tiết <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
