import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Tài khoản Agency Invoice khác gì tài khoản cá nhân?",
    answer: "Tài khoản Agency Invoice được cấp trực tiếp từ đối tác của Meta, Google, TikTok. Nó có độ tin cậy cao hơn, không bị giới hạn ngân sách chi tiêu hàng ngày, ưu tiên phân phối quảng cáo và đặc biệt là được hỗ trợ kỹ thuật trực tiếp khi gặp sự cố. Ngoài ra, doanh nghiệp có thể xuất hóa đơn VAT 100% cho chi phí quảng cáo."
  },
  {
    question: "Keycee Media có cam kết doanh thu không?",
    answer: "Chúng tôi cam kết KPI dựa trên các chỉ số thực tế như CPA (Chi phí trên mỗi hành động), ROAS (Lợi nhuận trên chi phí quảng cáo) hoặc số lượng đơn hàng/lead. Tuy nhiên, doanh thu còn phụ thuộc vào nhiều yếu tố như chất lượng sản phẩm, giá cả và dịch vụ khách hàng của doanh nghiệp. Chúng tôi sẽ tư vấn lộ trình tối ưu nhất để đạt được mục tiêu doanh thu."
  },
  {
    question: "Quy trình bắt đầu hợp tác như thế nào?",
    answer: "Quy trình gồm 4 bước: 1. Khám bệnh & Audit (Miễn phí); 2. Lên chiến lược & Báo giá; 3. Ký kết hợp đồng & Triển khai; 4. Tối ưu & Báo cáo định kỳ. Thông thường, chúng tôi có thể bắt đầu triển khai ngay sau 3-5 ngày làm việc."
  },
  {
    question: "Chi phí dịch vụ được tính như thế nào?",
    answer: "Chi phí dịch vụ tại Keycee Media rất linh hoạt, tùy thuộc vào quy mô ngân sách và mục tiêu của bạn. Chúng tôi có các mô hình: Phí quản lý cố định (Fixed fee), Phí theo % ngân sách, hoặc Phí theo hiệu quả (Performance-based). Hãy liên hệ để nhận báo giá chi tiết cho doanh nghiệp của bạn."
  },
  {
    question: "Tôi có được quyền sở hữu các tài sản sáng tạo không?",
    answer: "Tất cả các tài sản sáng tạo như kịch bản, video, thiết kế, landing page được sản xuất trong quá trình hợp tác đều thuộc quyền sở hữu của khách hàng sau khi hoàn tất thanh toán. Chúng tôi cam kết bàn giao đầy đủ file gốc khi kết thúc dự án."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Giải Đáp Thắc Mắc</h2>
          <p className="text-gray-500">Mọi thứ bạn cần biết về cách chúng tôi vận hành và hỗ trợ doanh nghiệp.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="glass-card border-white/5 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-bold pr-8">{faq.question}</span>
                <div className={`shrink-0 p-2 rounded-full border border-white/10 ${openIndex === index ? 'bg-cyan-accent text-black border-cyan-accent' : 'text-gray-500'}`}>
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
