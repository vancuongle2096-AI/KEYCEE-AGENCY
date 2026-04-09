import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useState } from "react";

const cases = [
  {
    title: 'Hạ "Giá Lead" 50% Cho Chuỗi TMV S.',
    tags: ["Facebook Ads", "Strategy"],
    result: "Giảm CPL từ 120k xuống 60k trong 3 tháng.",
    image: "https://picsum.photos/seed/marketing1/800/500",
  },
  {
    title: "Bùng Nổ Doanh Số TikTok Shop Cho Brand Mỹ Phẩm",
    tags: ["TikTok Shop", "Short Video"],
    result: "Đạt 10,000+ đơn hàng/tháng từ con số 0.",
    image: "https://picsum.photos/seed/marketing2/800/500",
  },
  {
    title: "Tối Ưu ROAS 8.0 Cho Sàn TMĐT Thời Trang",
    tags: ["Google Ads", "Performance"],
    result: "Tăng trưởng doanh thu 300% sau khi tối ưu feed.",
    image: "https://picsum.photos/seed/marketing3/800/500",
  },
];

export default function CaseStudies() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % cases.length);
  const prev = () => setActive((prev) => (prev - 1 + cases.length) % cases.length);

  return (
    <section id="portfolio" className="py-12 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Đột Phá Doanh Thu - Kết Quả Thực Tế</h2>
            <p className="text-gray-500">Những con số không biết nói dối. Chúng tôi chứng minh năng lực qua từng dự án thành công.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={prev} className="p-3 border border-white/10 rounded-full hover:bg-white/5 transition-colors">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} className="p-3 border border-cyan-accent rounded-full text-cyan-accent hover:bg-cyan-accent/10 transition-colors">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <motion.div 
            className="flex gap-6"
            animate={{ x: `-${active * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {cases.map((item, index) => (
              <div key={index} className="min-w-full md:min-w-[calc(50%-12px)] lg:min-w-[calc(33.33%-16px)]">
                <div className="glass-card overflow-hidden group h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      {item.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-cyan-accent/20 border border-cyan-accent/30 text-cyan-accent text-[10px] font-bold rounded">
                          [{tag}]
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-accent transition-colors line-clamp-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.result}</p>
                    <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 hover:text-cyan-accent transition-colors mt-auto">
                      Xem chi tiết <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
