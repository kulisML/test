import React from "react";
import { Bot, ChevronRight, Layers, ArrowDown, ExternalLink, Network, ShieldCheck, Cpu, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import FeatureMatrix from "./components/FeatureMatrix";
import MobileMockups from "./components/MobileMockups";
import DevConsole from "./components/DevConsole";
import LofiBoard from "./components/LofiBoard";
import AutomationComparison from "./components/AutomationComparison";
import WorkflowMonitor from "./components/WorkflowMonitor";

// Gradient Border Shell technique wrapper as specified in guidelines
function GradientBorderShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div 
      className={`relative p-0 overflow-hidden ${className}`}
      style={{
        borderRadius: "0px",
        background: "radial-gradient(circle, rgba(229, 255, 0, 0.03) 0%, rgba(0, 0, 0, 0) 60%)"
      }}
    >
      {/* 1px Fine outer glow border mockup overlay */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      {children}
    </div>
  );
}

export default function App() {
  
  const scrollToCourse = () => {
    const el = document.getElementById("lofi-induction");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-[#9CA3AF] relative overflow-hidden selection:bg-[#E5FF00] selection:text-black">
      
      {/* BACKGROUND DECO WATERMARK (display-lg spec text) */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0 overflow-hidden text-center opacity-[0.025] hidden lg:block">
        <span className="font-sans text-[236.16px] font-black leading-[188.928px] tracking-[-0.05em] text-[#E5FF00] uppercase block">
          AUTOMATE
        </span>
      </div>

      <div className="absolute top-[800px] left-1/2 -translate-x-1/2 select-none pointer-events-none z-0 overflow-hidden text-center opacity-[0.015] hidden lg:block">
        <span className="font-sans text-[236.16px] font-black leading-[188.928px] tracking-[-0.05em] text-white uppercase block">
          DATABASE
        </span>
      </div>

      {/* TOP COMPACT FIXED NAVIGATION BAR */}
      <nav className="relative z-50 border-b border-white/5 bg-[#1A1A1A]/90 backdrop-blur-md select-none">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center bg-[#E5FF00] font-mono font-black text-black text-sm">
                A
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-extrabold tracking-tight text-white uppercase font-sans leading-none">
                  Melnikov AI
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#E5FF00] uppercase leading-none mt-1">
                  Automation Agency
                </span>
              </div>
            </div>

            {/* Quick Human Labels Navigation Links */}
            <div className="hidden md:flex items-center gap-6 text-xs font-mono tracking-wider">
              <a href="#features" className="text-[#9CA3AF] hover:text-[#E5FF00] transition-colors uppercase">
                Решения
              </a>
              <a href="#dev-workspace" className="text-[#9CA3AF] hover:text-[#E5FF00] transition-colors uppercase">
                Экспертность
              </a>
              <a href="#lofi-induction" className="text-[#9CA3AF] hover:text-[#E5FF00] transition-colors uppercase">
                Наставничество
              </a>
            </div>

            {/* Header Right Action */}
            <div>
              <button 
                onClick={scrollToCourse}
                className="hidden sm:inline-flex bg-transparent hover:bg-[#E5FF00] hover:text-black border border-[#E5FF00] text-[#E5FF00] font-mono text-[10px] font-bold uppercase tracking-wider py-2 px-4 transition-all duration-300 active:scale-[0.97]"
                style={{ borderRadius: "0px" }}
              >
                ЗАПИСАТЬСЯ ➔
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MAIN CONTAINER CONTENT WRAPPER */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-16">
        
        {/* HERO SECTION WITH SPECIAL SPECS GRID */}
        <section className="relative pt-12 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center justify-between select-none">
          <div className="lg:col-span-8 space-y-6">
            
            {/* Scarcity / Quality tag in system badge mode */}
            <div className="inline-flex items-center gap-2 bg-[#E5FF00]/10 border border-[#E5FF00]/30 py-1.5 px-3 text-[#E5FF00] font-mono text-[10px] font-bold uppercase tracking-widest">
              <span>★ SYSTEM ONLINE : N8N PRO INTEGRATOR</span>
            </div>

            {/* TITLE: Display Medium Exact Spec */}
            <h1 className="text-[34px] sm:text-[48px] font-bold text-white leading-tight tracking-tight sm:leading-[56px] sm:tracking-[-0.02em] font-sans">
              Хватит строить ИИ-агентов. Вашему бизнесу нужна простая автоматизация.
            </h1>

            {/* SUBTITLE */}
            <p className="max-w-2xl text-[14px] sm:text-[16px] font-medium text-[#9CA3AF] leading-relaxed sm:leading-[25px]">
              Внедряем предсказуемые, линейные воркфлоу и умных ботов без галлюцинаций, хаоса и слива бюджета на API. Настраиваем процессы, которые реально работают с первого дня.
            </p>

            {/* HERO CTA ACTIONS */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={scrollToCourse}
                className="bg-[#E5FF00] text-black hover:bg-black hover:text-[#E5FF00] hover:border-[#E5FF00] border border-transparent font-sans text-[16px] font-semibold tracking-wider py-4 px-8 flex items-center justify-center gap-2 transition-all duration-300 shadow-xl active:scale-[0.98]"
                style={{ borderRadius: "0px" }}
              >
                Записаться на практикум
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
              
              <a
                href="#dev-workspace"
                className="bg-transparent text-[#9CA3AF] hover:text-white border border-white/10 hover:border-white/20 font-sans text-[14px] font-medium py-4 px-6 flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98]"
                style={{ borderRadius: "0px" }}
              >
                Посмотреть примеры кода
                <ArrowDown className="h-4 w-4 shrink-0 animate-bounce" />
              </a>
            </div>

            {/* Micro proof indices */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 max-w-xl font-mono text-xs">
              <div className="flex items-center gap-2.5">
                <div className="h-1.5 w-1.5 bg-[#E5FF00] rounded-none"></div>
                <span>Окупаемость &lt; 30 дней</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-1.5 w-1.5 bg-[#22C55E] rounded-none"></div>
                <span>99.9% надежность API</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-1.5 w-1.5 bg-[#E5FF00] rounded-none"></div>
                <span>Борьба с рутиной 24/7</span>
              </div>
            </div>

          </div>

          {/* Interactive visual device panel right side (4 cols) */}
          <div className="lg:col-span-4 hidden lg:block">
            <WorkflowMonitor />
          </div>
        </section>

        {/* SECTION 1.2: AUTOMATION VS AI AGENTS COMPARISON (Block 2 of Marketing Plan) */}
        <AutomationComparison />

        {/* SECTION 1: CORE AUTOMATION PILLARS (3-Column Grid Glassy) */}
        <GradientBorderShell>
          <FeatureMatrix />
        </GradientBorderShell>

        {/* SECTION 1.5: INTERFACES IN ACTION (Mobile Viewports Case Studies) */}
        <GradientBorderShell>
          <MobileMockups />
        </GradientBorderShell>

        {/* SECTION 2: TRUST / EXPERT PRESENTATION (Dev Environment Presentation) */}
        <GradientBorderShell>
          <DevConsole />
        </GradientBorderShell>

        {/* SECTION 3: PRACTICAL EDUCATION SPECIAL WORKBOARD (Lofi flipchart schema exception) */}
        <LofiBoard />

        {/* FOOTER */}
        <footer className="border-t border-white/5 pt-10 pb-16 select-none font-mono text-xs">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo Left */}
            <div className="flex items-center gap-2 text-white">
              <div className="h-6 w-6 bg-[#E5FF00] text-black font-extrabold flex items-center justify-center text-[11px]">
                A
              </div>
              <span className="font-extrabold uppercase text-xs tracking-tight">MELNIKOV AI AUTOMATIONS</span>
            </div>

            {/* Quick spec links */}
            <div className="flex flex-wrap justify-center gap-6 text-[10px] text-[#9CA3AF]">
              <span>© {new Date().getFullYear()} Melnikov. Все права защищены.</span>
              <span>Код качества FZ-152</span>
              <a href="#lofi-induction" className="hover:text-white underline">Наставнический курс</a>
            </div>

            {/* Developer credentials */}
            <div className="text-[10px] text-[#9CA3AF]/60 flex items-center gap-1">
              <span>DESIGN SPECIFICATION:</span>
              <span className="text-[#E5FF00]">ALPHA_3.5_GRID</span>
            </div>

          </div>
        </footer>

      </main>
    </div>
  );
}
