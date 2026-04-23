import { ClipboardList, Heart, Gift } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Registry | Vmax",
  description: "Create and manage your Vmax registry for weddings, birthdays, and special occasions.",
};

export default function RegistryPage() {
  const registryTypes = [
    {
      icon: Heart,
      title: "Wedding Registry",
      description: "Build your dream home together. Share your wishlist with family and friends.",
      color: "bg-pink-50 border-pink-200 text-pink-600",
      iconBg: "bg-pink-100",
    },
    {
      icon: Gift,
      title: "Birthday Registry",
      description: "No more guessing. Let your loved ones know exactly what you want.",
      color: "bg-purple-50 border-purple-200 text-purple-600",
      iconBg: "bg-purple-100",
    },
    {
      icon: ClipboardList,
      title: "Custom Registry",
      description: "Baby showers, housewarmings, or any occasion. Create a list for anything.",
      color: "bg-cyan-50 border-cyan-200 text-cyan-600",
      iconBg: "bg-cyan-100",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">Vmax Registry</h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Create a wishlist for life&apos;s biggest moments and share it with the people who matter most
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-8">
        {/* Registry Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {registryTypes.map((type) => (
            <div
              key={type.title}
              className={`${type.color} border rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer`}
            >
              <div className={`${type.iconBg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <type.icon size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{type.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{type.description}</p>
            </div>
          ))}
        </div>

        {/* Coming Soon CTA */}
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center border border-gray-100">
          <div className="text-5xl mb-4">🎁</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Registry Feature Coming Soon</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            We&apos;re building a beautiful registry experience. Be the first to know when it launches.
          </p>
          <Link
            href="/products"
            className="inline-block bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold px-8 py-3 rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </main>
  );
}
