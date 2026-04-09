import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Target, 
  BarChart3, 
  PenTool, 
  Video, 
  Users, 
  Palette, 
  ShieldAlert, 
  CreditCard,
  ArrowUpRight
} from "lucide-react";

const services = [
  {
    title: "Tư Vấn Chiến Lược Marketing Tổng Thể",
    desc: "Xây dựng bản đồ tăng trưởng bền vững dựa trên dữ liệu thị trường thực tế.",
    icon: <Target className="text-cyan-accent" />,
    path: "/services/marketing-strategy"
  },
  {
    title: "Thực Thi Quảng Cáo Đa Nền Tảng",
    desc: "Tối ưu ROAS/CPA trên Meta, Google, TikTok với kỹ thuật chuyên sâu.",
    icon: <BarChart3 className="text-cyan-accent" />,
    highlight: true,
    path: "/services/performance-ads"
  },
  {
    title: "Sáng Tạo Nội Dung (Content Marketing)",
    desc: "Nội dung định hướng insight, bài viết PR và kịch bản bán hàng chuyên nghiệp.",
    icon: <PenTool className="text-cyan-accent" />,
    path: "/services/content-marketing"
  },
  {
    title: "Sản Xuất Video Ngắn (Reels/TikTok)",
    desc: "Sản xuất video viral, bắt trend nhanh chóng để bùng nổ tương tác.",
    icon: <Video className="text-cyan-accent" />,
    path: "/services/video-production"
  },
  {
    title: "Chăm Sóc & Quản Trị Fanpage Trọn Gói",
    desc: "Duy trì hiện diện thương hiệu nhất quán và chuyên nghiệp mỗi ngày.",
    icon: <Users className="text-cyan-accent" />,
    path: "/services/fanpage-management"
  },
  {
    title: "Thiết kế Bộ Nhận Diện Thương Hiệu",
    desc: "Logo, Banner, Poster mang đậm bản sắc riêng của doanh nghiệp.",
    icon: <Palette className="text-cyan-accent" />,
    path: "/services/brand-identity"
  },
  {
    title: "Tư vấn & Xử lý Sự cố Tài khoản",
    desc: "Kháng nghị tài khoản, fanpage bị vô hiệu hóa nhanh chóng, an toàn.",
    icon: <ShieldAlert className="text-cyan-accent" />,
    path: "/services/account-recovery"
  },
  {
    title: "Cung cấp Tài khoản Quảng cáo Agency",
    desc: "Tài khoản Invoice không giới hạn ngân sách, ưu tiên phân phối.",
    icon: <CreditCard className="text-cyan-accent" />,
    path: "/services/agency-accounts"
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Hệ Sinh Thái Dịch Vụ Thực Chiến</h2>
          <div className="w-24 h-1 bg-cyan-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                boxShadow: "0 0 30px rgba(0, 240, 255, 0.15)",
              }}
              className={`p-8 glass-card group relative overflow-hidden flex flex-col h-full ${
                service.highlight ? "border-cyan-accent/50" : ""
              }`}
            >
              {service.highlight && (
                <div className="absolute top-0 right-0 bg-cyan-accent text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-tighter">
                  Phổ biến nhất
                </div>
              )}
              
              <div className="mb-6 p-3 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3 leading-tight group-hover:text-cyan-accent transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                {service.desc}
              </p>
              
              <Link 
                to={service.path} 
                className="inline-flex items-center gap-2 text-xs font-bold text-cyan-accent uppercase tracking-widest group-hover:gap-3 transition-all mt-auto"
              >
                Xem chi tiết <ArrowUpRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
