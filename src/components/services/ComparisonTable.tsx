import { motion } from "motion/react";
import { X, Check, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function ComparisonTable() {
  return (
    <section id="comparison-table" className="py-24 bg-card/20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-accent/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Giải Quyết Triệt Để Nỗi Đau Doanh Nghiệp</h2>
          <p className="text-gray-500">Sự khác biệt giữa việc tự vận hành và đồng hành cùng Keycee Media.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Problem Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 glass-card border-white/5 bg-white/5"
          >
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-gray-400 mb-2 uppercase tracking-widest">Vấn đề của bạn</h3>
              <div className="h-1 w-12 bg-red-500/50 mx-auto rounded-full" />
            </div>
            
            <ul className="space-y-6 mb-10">
              {[
                "Chết tài khoản liên tục, gián đoạn kinh doanh",
                "Chi phí Lead quá đắt, không kiểm soát được CPA",
                "Chạy quảng cáo không có hóa đơn thuế minh bạch",
                "Thiếu dữ liệu đo lường, tối ưu bằng cảm tính",
                "Nội dung cũ kỹ, không bắt kịp xu hướng video ngắn"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-500">
                  <X className="text-red-500 shrink-0" size={20} />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solution Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 glass-card border-cyan-accent/50 relative glow-cyan z-10"
          >
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-cyan-accent mb-2 uppercase tracking-widest">Giải pháp của Keycee</h3>
              <div className="h-1 w-20 bg-cyan-accent mx-auto rounded-full" />
            </div>
            
            <ul className="space-y-6 mb-10">
              {[
                "Cấp tài khoản Agency Invoice (No Limit, Priority)",
                "Tối ưu bằng dữ liệu & Insight thực chiến",
                "Xuất hóa đơn VAT 100% minh bạch cho DN",
                "Hệ thống đo lường GA4/GTM chuẩn xác",
                "Sản xuất Creative & Video ngắn bắt trend"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white">
                  <Check className="text-cyan-accent shrink-0" size={20} />
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
