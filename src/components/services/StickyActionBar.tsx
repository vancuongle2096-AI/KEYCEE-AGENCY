import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function StickyActionBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 z-40 md:left-1/2 md:-translate-x-1/2 md:w-fit"
        >
          <div className="glass-card bg-background/90 backdrop-blur-2xl border-cyan-accent/20 px-8 py-4 flex flex-col md:flex-row items-center gap-8 shadow-2xl shadow-cyan-accent/5">
            <p className="text-sm font-medium text-white/90 whitespace-nowrap tracking-tight">
              Đừng để đối thủ vượt lên. <span className="text-cyan-accent font-bold">Bắt đầu ngay hôm nay!</span>
            </p>
            <Link 
              to="/book-demo" 
              className="group relative px-8 py-3 bg-cyan-accent text-black font-black uppercase tracking-widest text-[11px] rounded-full flex items-center gap-3 hover:scale-105 transition-all duration-300 glow-cyan whitespace-nowrap"
            >
              Liên Hệ Tư Vấn 
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
