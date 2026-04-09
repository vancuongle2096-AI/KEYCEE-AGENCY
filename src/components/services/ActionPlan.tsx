import { motion } from "motion/react";

const steps = [
  {
    title: "Khám Bệnh & Phân Tích (Audit)",
    desc: "Chúng tôi thực hiện Audit toàn diện tài khoản quảng cáo, website và đối thủ cạnh tranh để tìm ra các 'điểm nghẽn' đang cản trở sự tăng trưởng của bạn.",
    icon: "01"
  },
  {
    title: "Lên Chiến Lược & KPI (Strategy)",
    desc: "Dựa trên dữ liệu Audit, Keycee xây dựng lộ trình thực thi chi tiết, xác định kênh trọng tâm và cam kết các chỉ số KPI (CPA, ROAS, Revenue) cụ thể.",
    icon: "02"
  },
  {
    title: "Thực Thi & Tối Ưu (Execute)",
    desc: "Triển khai quảng cáo đa kênh kết hợp sản xuất nội dung sáng tạo. Đội ngũ chuyên gia tối ưu hóa từng giờ để đảm bảo ngân sách được chi tiêu hiệu quả nhất.",
    icon: "03"
  },
  {
    title: "Báo Cáo & Nhân Bản (Scale)",
    desc: "Báo cáo minh bạch 1-1 định kỳ. Khi đã tìm ra 'công thức thắng', chúng tôi sẽ tiến hành Scale ngân sách để bùng nổ doanh thu cho doanh nghiệp.",
    icon: "04"
  }
];

export default function ActionPlan() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Quy Trình Triển Khai Thực Chiến</h2>
          <p className="text-gray-500">Chặt chẽ, minh bạch và tập trung vào hiệu quả cuối cùng.</p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-white/10 to-transparent hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-card border border-white/10 flex items-center justify-center mb-6 group-hover:border-cyan-accent group-hover:glow-cyan transition-all duration-500">
                  <span className="text-xl font-bold text-gray-500 group-hover:text-cyan-accent">{step.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-accent transition-colors">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
