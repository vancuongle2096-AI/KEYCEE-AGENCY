import { Link } from "react-router-dom";
import { Facebook, Phone, Globe } from "lucide-react";

import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="mb-6 inline-block">
              <Logo />
            </Link>
            <p className="text-gray-500 text-sm max-w-sm mb-6">
              Đại lý Performance Marketing hàng đầu & Đối tác chiến lược. 
              Chuyên gia may đo lộ trình tăng trưởng từ Zero to One cho doanh nghiệp.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/keyceemedia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan-accent hover:text-cyan-accent transition-all group">
                <Facebook size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://zalo.me/0704740474" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan-accent hover:text-cyan-accent transition-all group">
                <span className="text-[10px] font-bold group-hover:scale-110 transition-transform">Zalo</span>
              </a>
              <a href="tel:0704740474" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan-accent hover:text-cyan-accent transition-all group">
                <Phone size={18} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Dịch Vụ</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/services" className="hover:text-cyan-accent transition-colors">Performance Ads</Link></li>
              <li><Link to="/services" className="hover:text-cyan-accent transition-colors">Content Strategy</Link></li>
              <li><Link to="/services" className="hover:text-cyan-accent transition-colors">Video Production</Link></li>
              <li><Link to="/services" className="hover:text-cyan-accent transition-colors">Agency Accounts</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-400">Công Ty</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/about" className="hover:text-cyan-accent transition-colors">Về chúng tôi</Link></li>
              <li><Link to="/careers" className="hover:text-cyan-accent transition-colors">Tuyển dụng</Link></li>
              <li><Link to="/privacy" className="hover:text-cyan-accent transition-colors">Chính sách bảo mật</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-accent transition-colors">Liên hệ</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2026 Keycee Media. Bản quyền đã được bảo hộ.</p>
          <p>Thiết kế chính xác cho Performance Marketing.</p>
        </div>
      </div>
    </footer>
  );
}
