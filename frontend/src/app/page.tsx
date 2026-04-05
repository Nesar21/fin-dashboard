import Link from "next/link";
import { Wallet, ArrowRight, ShieldCheck, PieChart, CreditCard, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center p-6 text-stone-800">
      
      {/* Editorial Decorative Background */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full bg-[#E4EBE0] opacity-50 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#FAF8F5] opacity-70 blur-[120px] pointer-events-none" />

      {/* Floating Design Elements */}
      <div className="absolute top-1/4 left-[15%] hidden lg:flex glass-card hero-float hero-float-1 px-5 py-3 shadow-sm items-center gap-3">
        <CreditCard className="w-5 h-5 text-[#6B7A5E]" />
        <span className="text-sm font-medium">Smart Transactions</span>
      </div>
      <div className="absolute bottom-1/3 right-[15%] hidden lg:flex glass-card hero-float hero-float-2 px-5 py-3 shadow-sm items-center gap-3">
        <PieChart className="w-5 h-5 text-[#6B7A5E]" />
        <span className="text-sm font-medium">Visual Insights</span>
      </div>
      <div className="absolute top-1/3 right-[20%] hidden xl:flex glass-card hero-float hero-float-3 p-3 rounded-full shadow-sm items-center justify-center">
        <div className="bg-[#F2F5EF] p-2 rounded-full"><Wallet className="w-4 h-4 text-[#556347]" /></div>
      </div>

      <div className="relative z-10 max-w-4xl w-full text-center space-y-10">
        
        {/* Animated Badge */}
        <div className="landing-hero-badge flex justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2F5EF] border border-[#C9D7C0] text-xs font-semibold text-[#556347] uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> Frontend Engineering Task
          </span>
        </div>

        {/* Hero Title */}
        <div className="space-y-6 relative">
          <h1 className="heading-display text-5xl md:text-7xl landing-hero-title mx-auto max-w-3xl leading-tight">
            Finance Dashboard <span className="italic text-[#6B7A5E]">Reimagined.</span>
          </h1>
          
          <p className="landing-hero-desc text-body text-lg md:text-xl max-w-2xl mx-auto">
            A meticulously crafted UI assignment demonstrating state management, responsive design, and elegant data visualization.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="landing-hero-buttons pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/dashboard" 
            className="btn-primary w-full sm:w-auto shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            Enter Dashboard <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost w-full sm:w-auto"
          >
            View Documentation
          </a>
        </div>

        {/* Trust/Feature Bar */}
        <div className="landing-hero-terminal pt-16 flex flex-wrap justify-center gap-6 sm:gap-10 text-stone-500">
          <div className="flex items-center gap-2 text-sm font-medium"><ShieldCheck className="w-5 h-5 text-[#8B9A7B]" /> Static Architecture</div>
          <div className="flex items-center gap-2 text-sm font-medium"><PieChart className="w-5 h-5 text-[#8B9A7B]" /> Recharts Integration</div>
          <div className="flex items-center gap-2 text-sm font-medium"><Wallet className="w-5 h-5 text-[#8B9A7B]" /> Local Storage Persistence</div>
        </div>

      </div>
    </div>
  );
}
