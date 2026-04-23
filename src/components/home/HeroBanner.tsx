import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden group">
      {/* Background Gradient to blend with content below */}
      <div className="absolute inset-x-0 bottom-0 h-32 md:h-64 bg-gradient-to-t from-gray-100 to-transparent z-10 pointer-events-none" />
      
      {/* Banner Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2070"
          alt="Huge Savings Promotion"
          fill
          className="object-cover object-top"
          priority
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Promotional Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 h-full flex flex-col justify-center items-start pt-10">
        <span className="bg-orange-400 text-slate-900 font-bold px-3 py-1 rounded-full text-sm mb-4 uppercase tracking-wider animate-pulse">
          Limited Time Offer
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white max-w-2xl leading-tight drop-shadow-lg">
          The Ultimate Tech Upgrade
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-100 max-w-xl drop-shadow-md font-medium">
          Save up to 40% on top electronics, home goods, and more.
        </p>
        <Link 
          href="#products" 
          className="mt-8 bg-orange-400 hover:bg-orange-500 text-slate-900 font-bold text-lg px-8 py-3 rounded-full transition-transform transform hover:scale-105 active:scale-95 shadow-xl"
        >
          Shop Now
        </Link>
      </div>

      {/* Slider Controls (Visual only for now) */}
      <button className="absolute top-1/2 left-4 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-md p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button className="absolute top-1/2 right-4 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-md p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
