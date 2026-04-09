import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-accent/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-accent/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-cyan-accent/30 bg-cyan-accent/5 text-cyan-accent text-xs font-bold tracking-widest uppercase mb-6">
            Đối tác chiến lược của Meta, Google, TikTok
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
            May Đo Lộ Trình Tăng Trưởng <br />
            <span className="text-gradient-cyan">Từ Zero to One</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Đối tác chiến lược Meta, Google, TikTok Ads. <br className="hidden md:block" />
            An tâm tuyệt đối về pháp lý (VAT 100%).
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link to="/book-demo" className="w-full sm:w-auto px-10 py-5 bg-cyan-accent text-black rounded-full font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:scale-105 transition-transform glow-cyan">
              Bắt đầu dự án <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="w-full sm:w-auto px-10 py-5 bg-transparent border border-purple-accent text-purple-accent rounded-full font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-purple-accent/10 transition-all">
              Khám phá dịch vụ <Play size={16} fill="currentColor" />
            </Link>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 glass-card"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold text-cyan-accent mb-1">10 Tỷ+</span>
            <span className="text-gray-500 text-sm uppercase tracking-wider">Ngân Sách/Tháng</span>
          </div>
          <div className="flex flex-col items-center border-y md:border-y-0 md:border-x border-white/10 py-6 md:py-0">
            <span className="text-3xl md:text-4xl font-bold text-cyan-accent mb-1">3,000+</span>
            <span className="text-gray-500 text-sm uppercase tracking-wider">TKQC Quản Lý</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold text-cyan-accent mb-1">500+</span>
            <span className="text-gray-500 text-sm uppercase tracking-wider">Doanh Nghiệp QC</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
