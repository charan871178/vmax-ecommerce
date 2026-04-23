"use client";

import { useState } from "react";
import { Headphones, Mail, MessageCircle, ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "How do I track my order?",
    answer: "Go to your Account → Returns & Orders to see real-time tracking for all your orders. You'll also receive email updates at each shipping milestone.",
  },
  {
    question: "What is Vmax's return policy?",
    answer: "Most items can be returned within 30 days of delivery for a full refund. Items must be in original condition. Certain categories like personalized items may have different policies.",
  },
  {
    question: "How do I become a seller on Vmax?",
    answer: "Click 'Sell' in the navigation bar to start the seller onboarding process. You'll need to create an account, verify your identity, and set up your product catalog.",
  },
  {
    question: "How do I change my delivery address?",
    answer: "Click 'Deliver to' in the header to update your delivery location. You can also manage saved addresses in your Account settings.",
  },
  {
    question: "Is my payment information secure?",
    answer: "Yes. Vmax uses industry-standard encryption and never stores your full card details. All transactions are processed through certified payment providers.",
  },
  {
    question: "How do I contact a seller directly?",
    answer: "On the product page, click the seller's name to view their profile. From there you can send a message or check their seller ratings and policies.",
  },
];

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Hero */}
      <div className="bg-slate-900 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Headphones size={48} className="text-orange-400 mx-auto mb-4" />
          <h1 className="text-4xl font-extrabold text-white mb-2">How can we help?</h1>
          <p className="text-gray-400 text-lg">
            Find answers to common questions or get in touch with our team
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-6">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-cyan-100 p-2.5 rounded-lg">
                <Mail size={20} className="text-cyan-700" />
              </div>
              <h3 className="font-bold text-gray-900">Email Support</h3>
            </div>
            <p className="text-gray-500 text-sm mb-3">Get help via email. We typically respond within 24 hours.</p>
            <a href="mailto:support@vmax.com" className="text-cyan-700 hover:text-orange-500 font-medium text-sm hover:underline">
              support@vmax.com →
            </a>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-green-100 p-2.5 rounded-lg">
                <MessageCircle size={20} className="text-green-700" />
              </div>
              <h3 className="font-bold text-gray-900">Live Chat</h3>
            </div>
            <p className="text-gray-500 text-sm mb-3">Chat with a support agent in real time during business hours.</p>
            <span className="text-green-600 font-medium text-sm">Available 9am – 9pm EST</span>
          </div>
        </div>

        {/* FAQ Section */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp size={20} className="text-orange-400 flex-shrink-0" />
                ) : (
                  <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 pt-0 border-t border-gray-100">
                  <p className="text-gray-600 leading-relaxed pt-3">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
