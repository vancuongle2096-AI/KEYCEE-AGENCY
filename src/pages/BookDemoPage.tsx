import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Star, Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Logo from "../components/Logo";

export default function BookDemoPage() {
  const [selectedDate, setSelectedDate] = useState<number | null>(24);
  const [selectedTime, setSelectedTime] = useState<string | null>("10:00 AM");

  const timeSlots = ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"];
  const availableDates = [15, 16, 18, 22, 23, 24, 25, 29, 30];

  return (
    <div className="min-h-screen bg-background text-white selection:bg-cyan-accent/30 selection:text-cyan-accent relative overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-accent/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-accent/5 blur-[120px] rounded-full -z-10" />

      {/* Minimalist Header */}
      <header className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <Link to="/" className="cursor-pointer">
          <Logo />
        </Link>
        {/* No navigation menu to prevent leaks */}
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Value Prop & Trust */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                Khám Phá Lộ Trình <br />
                <span className="text-gradient-cyan">Tăng Trưởng X3</span> <br />
                Doanh Thu
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed">
                Đặt lịch tư vấn 1-1 miễn phí (45 phút) với chuyên gia Performance Marketing của Keycee Media.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {[
                "Khám bệnh tài khoản & Audit hệ thống Ads.",
                "Lên chiến lược X3 doanh thu thực chiến.",
                "Giải pháp tài khoản Agency Invoice (No Limit).",
                "Tối ưu phễu chuyển đổi & Creative Strategy."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 group">
                  <div className="mt-1 p-1 bg-cyan-accent/10 rounded-full text-cyan-accent group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-gray-300 font-medium">{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Testimonial & Logos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="p-6 glass-card border-white/5 bg-white/5 relative overflow-hidden">
                <div className="flex gap-1 mb-4 text-cyan-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm text-gray-300 italic leading-relaxed mb-4">
                  "Keycee giúp chúng tôi giảm 50% chi phí Lead ngay tháng đầu tiên. Đội ngũ chuyên môn cực kỳ cao và hỗ trợ tài khoản rất nhanh."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-700" />
                  <div>
                    <p className="text-xs font-bold">Founder Chuỗi TMV S.</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Khách hàng cao cấp</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 opacity-30 grayscale items-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg" alt="Honda" className="h-4" referrerPolicy="no-referrer" />
                <img src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" className="h-4" referrerPolicy="no-referrer" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg" alt="Shopee" className="h-4" referrerPolicy="no-referrer" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-4" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Booking Widget */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="glass-card border-white/10 bg-card/40 p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="flex flex-col md:flex-row gap-10">
                
                {/* Step 1: Calendar */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold flex items-center gap-2">
                      <CalendarIcon size={18} className="text-cyan-accent" /> Tháng 3, 2026
                    </h3>
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-white/5 rounded-lg transition-colors"><ChevronLeft size={16} /></button>
                      <button className="p-1.5 hover:bg-white/5 rounded-lg transition-colors"><ChevronRight size={16} /></button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">
                    {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map(d => <div key={d}>{d}</div>)}
                  </div>
                  
                  <div className="grid grid-cols-7 gap-2">
                    {[...Array(31)].map((_, i) => {
                      const day = i + 1;
                      const isAvailable = availableDates.includes(day);
                      const isSelected = selectedDate === day;
                      
                      return (
                        <button
                          key={i}
                          disabled={!isAvailable}
                          onClick={() => setSelectedDate(day)}
                          className={`aspect-square rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
                            isSelected 
                              ? "bg-cyan-accent text-black glow-cyan scale-110 shadow-[0_0_15px_rgba(0,240,255,0.4)]" 
                              : isAvailable 
                                ? "bg-cyan-accent/10 text-cyan-accent hover:bg-cyan-accent/20" 
                                : "text-gray-700 cursor-not-allowed"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Time Slots */}
                <div className="md:w-48 space-y-6">
                  <h3 className="font-bold flex items-center gap-2 mb-2">
                    <Clock size={18} className="text-cyan-accent" /> Khung giờ
                  </h3>
                  <div className="flex flex-col gap-3">
                    {timeSlots.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-3 px-4 rounded-full text-xs font-bold transition-all border ${
                            isSelected
                              ? "bg-cyan-accent text-black border-cyan-accent glow-cyan shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                              : "bg-white/5 border-white/10 text-gray-400 hover:border-cyan-accent hover:text-cyan-accent"
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 3: Lead Form */}
              <div className="mt-12 pt-12 border-t border-white/10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Họ & Tên</label>
                    <input 
                      type="text" 
                      placeholder="Nguyễn Văn A"
                      className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email công việc</label>
                    <input 
                      type="email" 
                      placeholder="name@company.com"
                      className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">SĐT / Zalo</label>
                    <input 
                      type="text" 
                      placeholder="090x xxx xxx"
                      className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Website/Fanpage hiện tại</label>
                    <input 
                      type="text" 
                      placeholder="https://..."
                      className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Ngân sách Ads hàng tháng</label>
                  <select className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-accent focus:outline-hidden transition-all appearance-none">
                    <option className="bg-card">Dưới 50tr</option>
                    <option className="bg-card">50tr - 200tr</option>
                    <option className="bg-card">200tr - 500tr</option>
                    <option className="bg-card">Trên 500tr</option>
                  </select>
                </div>

                <button className="w-full py-5 bg-cyan-accent text-black font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all glow-cyan animate-pulse">
                  Xác Nhận Đặt Lịch Tư Vấn
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 text-center text-[10px] text-gray-600 uppercase tracking-[0.3em]">
        © 2026 Keycee Media • Elite Performance Marketing
      </footer>
    </div>
  );
}
