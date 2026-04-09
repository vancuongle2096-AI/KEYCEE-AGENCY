import { motion } from "motion/react";
import { FileText, Award, Zap } from "lucide-react";

const usps = [
  {
    title: "An Tâm Tuyệt Đối Về Pháp Lý (VAT 100%)",
    desc: "Minh bạch chi phí, đầy đủ hóa đơn chứng từ. Chúng tôi xử lý mọi vấn đề pháp lý để bạn tập trung kinh doanh.",
    icon: <FileText className="text-cyan-accent" size={32} />,
  },
  {
    title: "Vị Thế Đối Tác Chiến Lược",
    desc: "Tiếp cận sớm nhất các tính năng mới từ Meta, Google, TikTok. Tài khoản Agency ưu tiên, không giới hạn.",
    icon: <Award className="text-cyan-accent" size={32} />,
  },
  {
    title: "Tư Duy Thực Chiến - Minh Bạch",
    desc: "Báo cáo trung thực 1-1. Chúng tôi không 'đốt tiền', chúng tôi tối ưu từng đồng ngân sách của bạn.",
    icon: <Zap className="text-cyan-accent" size={32} />,
  },
];

export default function USPs() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-purple-accent/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Tại Sao Đối Tác Tin Tưởng Keycee Media?</h2>
          <p className="text-gray-500">Sự khác biệt tạo nên vị thế dẫn đầu trong ngành Performance Marketing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {usps.map((usp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-10 glass-card text-center group"
            >
              <div className="mb-8 flex justify-center">
                <div className="p-5 bg-cyan-accent/5 rounded-full border border-cyan-accent/20 group-hover:border-cyan-accent transition-colors">
                  {usp.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">{usp.title}</h3>
              <p className="text-gray-400 leading-relaxed">{usp.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos Marquee */}
        <div className="mt-16 pt-8 border-t border-white/5 overflow-hidden">
          <p className="text-center text-gray-500 text-[10px] uppercase tracking-[0.3em] mb-8">Được tin tưởng bởi các nền tảng toàn cầu</p>
          
          <div className="relative flex overflow-hidden group">
            <motion.div 
              className="flex whitespace-nowrap gap-16 md:gap-32 items-center py-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {/* Double the logos for seamless loop */}
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-16 md:gap-32 items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500 shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" alt="Meta" className="h-8 md:h-10 shrink-0" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-8 md:h-10 shrink-0" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" className="h-8 md:h-10 shrink-0" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg" alt="Shopee" className="h-8 md:h-10 shrink-0" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg" alt="Honda" className="h-8 md:h-10 shrink-0" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Nike" className="h-6 md:h-8 shrink-0" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" alt="Adidas" className="h-8 md:h-10 shrink-0" referrerPolicy="no-referrer" />
                </div>
              ))}
            </motion.div>
            
            {/* Gradient Overlays for Fade Effect */}
            <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-background to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-background to-transparent z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
