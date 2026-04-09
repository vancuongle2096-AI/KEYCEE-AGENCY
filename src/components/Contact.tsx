import { motion } from "motion/react";
import { Send, MapPin, Phone, Mail, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-12 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Sẵn Sàng Khởi Động Dự Án?</h2>
          <p className="text-gray-500">Hãy để lại thông tin, chuyên gia của chúng tôi sẽ liên hệ tư vấn lộ trình tối ưu nhất.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 glass-card glow-cyan"
          >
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
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                  <input 
                    type="email" 
                    placeholder="name@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Zalo / Số điện thoại</label>
                  <input 
                    type="text" 
                    placeholder="090x xxx xxx"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Dịch vụ quan tâm</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors appearance-none">
                    <option className="bg-card">Tư vấn chiến lược</option>
                    <option className="bg-card">Performance Ads</option>
                    <option className="bg-card">Content Marketing</option>
                    <option className="bg-card">Video Production</option>
                    <option className="bg-card">Agency Account</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Lời nhắn (Tùy chọn)</label>
                <textarea 
                  rows={4}
                  placeholder="Chia sẻ thêm về mục tiêu của bạn..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-colors resize-none"
                />
              </div>

              <button className="w-full py-4 bg-cyan-accent text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all glow-cyan">
                Gửi Yêu Cầu Giao Trọng Trách <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=KeyCee+Media+14/2A+Thạnh+Lộc+47+An+Phú+Đông+Quận+12" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-6 glass-card flex items-start gap-4 hover:border-cyan-accent/50 transition-all group"
              >
                <div className="p-3 bg-cyan-accent/10 rounded-lg text-cyan-accent group-hover:glow-cyan transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Địa chỉ</h4>
                  <p className="text-sm text-gray-400">14/2A, Thạnh Lộc 47, Quận 12, HCM</p>
                </div>
              </a>
              <a 
                href="tel:0704740474"
                className="p-6 glass-card flex items-start gap-4 hover:border-purple-accent/50 transition-all group"
              >
                <div className="p-3 bg-purple-accent/10 rounded-lg text-purple-accent group-hover:glow-purple transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Hotline</h4>
                  <p className="text-sm text-gray-400">07.0474.0474</p>
                </div>
              </a>
            </div>

            {/* Real Google Map */}
            <div className="h-80 glass-card relative overflow-hidden group border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.9738790034594!2d106.68420845268132!3d10.889589569585041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f43798634df%3A0x2c670f0f206d7101!2sKeyCee%20Media!5e0!3m2!1svi!2s!4v1774314793985!5m2!1svi!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              ></iframe>
              {/* Address Overlay */}
              <div className="absolute bottom-4 left-4 px-3 py-1.5 glass-card bg-black/60 backdrop-blur-md border border-white/10 pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
                <span className="text-[9px] font-bold uppercase tracking-widest text-cyan-accent block">Keycee HQ • 14/2A, Thạnh Lộc 47, Quận 12, HCM</span>
              </div>
            </div>

            <div className="p-8 glass-card bg-linear-to-br from-purple-accent/10 to-transparent border-purple-accent/20">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="text-purple-accent" /> Hỗ trợ 24/7
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng giải đáp mọi thắc mắc về tài khoản quảng cáo và chiến dịch của bạn.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
