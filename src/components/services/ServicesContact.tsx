import { motion } from "motion/react";
import { Send } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServicesContact() {
  return (
    <section className="py-24 bg-card/10">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 glass-card border-purple-accent/30 relative overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-accent/10 blur-[80px] rounded-full" />
          
          <div className="relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Yêu Cầu Báo Giá Tùy Chỉnh</h2>
              <p className="text-gray-400">Chia sẻ nhu cầu của bạn, chúng tôi sẽ thiết kế giải pháp phù hợp nhất.</p>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Họ và Tên</label>
                  <input 
                    type="text" 
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Số điện thoại (Zalo)</label>
                  <input 
                    type="text" 
                    placeholder="070474.0474"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Link Website / Fanpage</label>
                  <input 
                    type="text" 
                    placeholder="https://..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Dịch vụ cần hỗ trợ</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors appearance-none">
                    <option className="bg-card">Mở TK Agency (Invoice)</option>
                    <option className="bg-card">Chạy Ads Tổng Thể</option>
                    <option className="bg-card">Thiết Kế Landing Page</option>
                    <option className="bg-card">Sản Xuất Video Viral</option>
                  </select>
                </div>
              </div>

              <Link to="/book-demo" className="w-full py-4 bg-purple-accent text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-all glow-purple">
                Gửi Yêu Cầu Tư Vấn <Send size={18} />
              </Link>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
