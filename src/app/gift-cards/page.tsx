import { Gift, CreditCard, Mail } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Gift Cards | Vmax",
  description: "Send the perfect gift. Vmax gift cards work for millions of items.",
};

export default function GiftCardsPage() {
  const giftCardOptions = [
    {
      amount: "$25",
      label: "Starter",
      description: "Perfect for a small treat",
      gradient: "from-emerald-400 to-teal-500",
    },
    {
      amount: "$50",
      label: "Popular",
      description: "Our most popular option",
      gradient: "from-orange-400 to-red-500",
      featured: true,
    },
    {
      amount: "$100",
      label: "Premium",
      description: "For something really special",
      gradient: "from-purple-500 to-indigo-600",
    },
    {
      amount: "$200",
      label: "Ultimate",
      description: "The ultimate gift experience",
      gradient: "from-yellow-400 to-orange-500",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Hero */}
      <div className="bg-slate-900 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-purple-500/10" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="bg-orange-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Gift size={32} className="text-slate-900" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">Vmax Gift Cards</h1>
          <p className="text-gray-400 text-lg max-w-lg mx-auto">
            Give the gift of choice. Vmax gift cards work for millions of items across every category
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-8">
        {/* Gift Card Amount Options */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {giftCardOptions.map((card) => (
            <div
              key={card.amount}
              className={`relative bg-gradient-to-br ${card.gradient} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer ${card.featured ? "ring-2 ring-white ring-offset-2 ring-offset-gray-50" : ""}`}
            >
              {card.featured && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white text-orange-500 text-xs font-bold px-3 py-0.5 rounded-full shadow-sm">
                  POPULAR
                </span>
              )}
              <p className="text-3xl font-extrabold mb-1">{card.amount}</p>
              <p className="font-semibold text-white/90">{card.label}</p>
              <p className="text-sm text-white/70 mt-1">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: CreditCard, title: "Instant Delivery", desc: "Sent directly to their email inbox within minutes" },
            { icon: Gift, title: "No Expiration", desc: "Gift cards never expire and have no hidden fees" },
            { icon: Mail, title: "Custom Message", desc: "Add a personal note to make it extra special" },
          ].map((feature) => (
            <div key={feature.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition-shadow">
              <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <feature.icon size={24} className="text-slate-700" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Coming Soon CTA */}
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center border border-gray-100">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Gift Cards Coming Soon</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            We&apos;re finalizing our gift card system. Browse our products and find the perfect gift directly.
          </p>
          <Link
            href="/products"
            className="inline-block bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold px-8 py-3 rounded-lg hover:from-orange-500 hover:to-orange-600 transition-all shadow-md hover:shadow-lg"
          >
            Shop Products Instead
          </Link>
        </div>
      </div>
    </main>
  );
}
