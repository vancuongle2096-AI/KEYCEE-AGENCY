import { motion } from "motion/react";
import { MapPin, Phone, Mail, ShieldCheck, Send } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect } from "react";

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-cyan-accent/30 selection:text-cyan-accent">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header Section */}
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
            >
              Kết Nối Với <span className="text-gradient-cyan">Keycee Media</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto"
            >
              Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Info & Trust */}
            <div className="lg:col-span-5 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                {/* Info Cards */}
                <div className="group relative">
                  <div className="absolute -inset-0.5 bg-linear-to-r from-purple-accent to-cyan-accent rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=KeyCee+Media+14/2A+Thạnh+Lộc+47+An+Phú+Đông+Quận+12" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="relative block glass-card border-white/5 bg-card/40 p-6 flex items-start gap-4 transition-transform hover:-translate-y-1"
                  >
                    <div className="p-3 bg-cyan-accent/10 rounded-xl text-cyan-accent glow-cyan">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-1">Trụ sở</h3>
                      <p className="text-gray-200">14/2A, Thạnh Lộc 47, Phường An Phú Đông, Quận 12, HCM</p>
                      <p className="text-cyan-accent text-[10px] font-bold mt-2 uppercase tracking-widest">Bấm để chỉ đường</p>
                    </div>
                  </a>
                </div>

                <div className="group relative">
                  <div className="absolute -inset-0.5 bg-linear-to-r from-purple-accent to-cyan-accent rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                  <a href="tel:0704740474" className="relative block glass-card border-white/5 bg-card/40 p-6 flex items-start gap-4 transition-transform hover:-translate-y-1">
                    <div className="p-3 bg-cyan-accent/10 rounded-xl text-cyan-accent glow-cyan">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-1">Kết nối trực tiếp</h3>
                      <p className="text-gray-200 font-bold text-lg">070474.0474</p>
                      <p className="text-gray-400 text-xs mt-1">Bấm để gọi ngay (24/7)</p>
                      <p className="text-gray-200 flex items-center gap-2 mt-2 text-sm">
                        <Mail size={14} className="text-cyan-accent" /> cskh@keyceemedia.com
                      </p>
                    </div>
                  </a>
                </div>

                <div className="group relative">
                  <div className="absolute -inset-0.5 bg-linear-to-r from-purple-accent to-cyan-accent rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                  <div className="relative glass-card border-white/5 bg-card/40 p-6 flex items-start gap-4 transition-transform hover:-translate-y-1">
                    <div className="p-3 bg-cyan-accent/10 rounded-xl text-cyan-accent glow-cyan">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-1">Pháp lý</h3>
                      <p className="text-gray-200 font-bold">Công ty TNHH Truyền thông & Thương mại Keycee</p>
                      <p className="text-gray-400 text-sm mt-1 italic">Hỗ trợ xuất hóa đơn VAT 100% hợp lệ</p>
                    </div>
                  </div>
                </div>

                {/* Map Section */}
                <div className="relative h-64 rounded-2xl overflow-hidden glass-card border border-white/10 bg-card/20 group">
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
                  <div className="absolute bottom-3 left-3 px-3 py-1.5 glass-card bg-black/60 backdrop-blur-md border border-white/10 pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-cyan-accent block">Keycee HQ • Quận 12, HCM</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="glass-card border-white/10 bg-card/40 p-8 md:p-10 shadow-2xl relative overflow-hidden"
              >
                {/* Ambient Glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-accent/5 blur-[80px] rounded-full" />
                
                <form className="space-y-8 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Họ và tên</label>
                      <input 
                        type="text" 
                        placeholder="Nguyễn Văn A"
                        className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all placeholder:text-gray-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email doanh nghiệp</label>
                      <input 
                        type="email" 
                        placeholder="name@company.com"
                        className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all placeholder:text-gray-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Số điện thoại / Zalo</label>
                      <input 
                        type="text" 
                        placeholder="090x xxx xxx"
                        className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all placeholder:text-gray-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Bạn cần hỗ trợ vấn đề gì?</label>
                      <select className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all appearance-none">
                        <option className="bg-card">Mở tài khoản Agency</option>
                        <option className="bg-card">Tư vấn Marketing Tổng thể</option>
                        <option className="bg-card">Xử lý sự cố tài khoản</option>
                        <option className="bg-card">Hợp tác</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Nội dung chi tiết</label>
                    <textarea 
                      rows={4}
                      placeholder="Hãy chia sẻ thêm về nhu cầu của bạn..."
                      className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all placeholder:text-gray-700 resize-none"
                    />
                  </div>

                  <button className="w-full py-5 bg-cyan-accent text-black font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all glow-cyan flex items-center justify-center gap-3">
                    Gửi Thông Tin <Send size={20} />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
