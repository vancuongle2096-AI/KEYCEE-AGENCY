import ServicesHero from "../components/services/ServicesHero";
import ServiceBlocks from "../components/services/ServiceBlocks";
import ComparisonTable from "../components/services/ComparisonTable";
import ActionPlan from "../components/services/ActionPlan";
import FAQ from "../components/services/FAQ";
import ServicesContact from "../components/services/ServicesContact";
import StickyActionBar from "../components/services/StickyActionBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ServicesPage() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-cyan-accent/30 selection:text-cyan-accent">
      <Navbar />
      <main>
        <ServicesHero />
        
        {/* Section Divider with Glow */}
        <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-accent/20 blur-[60px] rounded-full" />
        </div>

        <ServiceBlocks />
        
        <ComparisonTable />
        
        <ActionPlan />

        <FAQ />
        
        {/* Bottom CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-purple-accent/5 to-transparent" />
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card border-white/10 bg-card/40 p-12 md:p-20 rounded-[40px] relative overflow-hidden"
            >
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-accent/10 blur-[100px] rounded-full" />
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-accent/10 blur-[100px] rounded-full" />
              
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight uppercase tracking-tighter">
                Sẵn Sàng Để <span className="text-gradient-cyan">Bứt Phá Doanh Thu?</span>
              </h2>
              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                Đừng để đối thủ bỏ xa. Hãy bắt đầu hành trình tăng trưởng của bạn cùng đội ngũ chuyên gia hàng đầu tại Keycee Media ngay hôm nay.
              </p>
              
              <Link 
                to="/book-demo" 
                className="inline-flex items-center gap-4 px-12 py-6 bg-cyan-accent text-black rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 transition-all glow-cyan"
              >
                Bắt đầu dự án <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </section>

        <ServicesContact />
      </main>
      <StickyActionBar />
      <Footer />
    </div>
  );
}
