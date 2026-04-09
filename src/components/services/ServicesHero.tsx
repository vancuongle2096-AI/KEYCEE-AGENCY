import { motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServicesHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Grid & Glows */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-cyan-accent/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-accent/10 blur-[100px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-cyan-accent text-[10px] font-black tracking-[0.3em] uppercase mb-4">
              <ShieldCheck size={16} className="animate-pulse" /> Elite Performance Ecosystem
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] uppercase">
              Hệ Sinh Thái <br />
              <span className="text-gradient-cyan">Thực Chiến</span> <br />
              <span className="text-outline-white opacity-50">Đẩy Số Toàn Diện</span>
            </h1>

            <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
              Chúng tôi không chỉ chạy quảng cáo. Chúng tôi xây dựng <span className="text-white">cỗ máy in tiền</span> bền vững cho doanh nghiệp của bạn thông qua sự kết hợp hoàn hảo giữa Công nghệ, Dữ liệu và Sáng tạo.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/book-demo" 
                className="group relative w-full sm:w-auto px-12 py-6 bg-cyan-accent text-black rounded-full font-black uppercase tracking-widest text-xs overflow-hidden transition-all hover:scale-105 active:scale-95 glow-cyan"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Bắt đầu bứt phá <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
              
              <button 
                onClick={() => document.getElementById('comparison-table')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-12 py-6 bg-transparent border border-white/10 text-white rounded-full font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-white/5 hover:border-white/30 transition-all"
              >
                Khám phá giải pháp
              </button>
            </div>
          </motion.div>

          {/* Stats/Trust Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/5 pt-12 w-full"
          >
            {[
              { label: "Ngân sách quản lý", value: "500B+" },
              { label: "Dự án thành công", value: "1,200+" },
              { label: "Tỷ lệ gia hạn", value: "95%" },
              { label: "Đối tác Agency", value: "Premium" },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <p className="text-2xl md:text-4xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
