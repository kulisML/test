import React, { useEffect, useState } from "react";
import { Check, X, Cpu, ShieldAlert, Zap, Loader2 } from "lucide-react";
import { motion } from "motion/react";

/*
Reading this as: comparison block for B2B buyers, with a clean dark-mode tech aesthetic, using motion for state highlighting.
DESIGN_VARIANCE: 7
MOTION_INTENSITY: 6
VISUAL_DENSITY: 4
*/

export default function AutomationComparison() {
  const [linearStep, setLinearStep] = useState(0);
  const [chaoticStep, setChaoticStep] = useState(0);

  // Linear Automation Cycle (Predictable flow)
  useEffect(() => {
    const interval = setInterval(() => {
      setLinearStep((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Chaotic Agent Cycle (Endless loop of thought -> error -> repeat)
  useEffect(() => {
    const sequence = [0, 1, 2, 3]; // 0: Start, 1: Think, 2: Action, 3: Error
    let currentIdx = 0;
    
    const runCycle = () => {
      currentIdx = (currentIdx + 1) % sequence.length;
      setChaoticStep(sequence[currentIdx]);
      
      // Variable timings to mimic chaotic agents (thoughts take longer, error is sudden)
      const nextDelay = currentIdx === 1 ? 2200 : currentIdx === 3 ? 1800 : 1200;
      timeoutId = setTimeout(runCycle, nextDelay);
    };

    let timeoutId = setTimeout(runCycle, 1200);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section className="relative z-10 py-16 border-t border-white/5 bg-[#17171C]/40">
      <style>{`
        @keyframes orbit {
          from { stroke-dashoffset: 280; }
          to { stroke-dashoffset: 0; }
        }
        .animate-orbit-path {
          animation: orbit 3s linear infinite;
        }
        .animate-orbit-fast {
          animation: orbit 1.5s linear infinite;
        }
      `}</style>

      {/* SECTION HEADER */}
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <span className="text-[10px] font-mono tracking-widest text-[#E5FF00] bg-[#E5FF00]/10 px-3 py-1 border border-[#E5FF00]/25 font-bold uppercase select-none">
          СРАВНЕНИЕ ПОДХОДОВ
        </span>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl font-sans">
          Предсказуемость против хаоса
        </h2>
        <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed">
          ИИ-агенты без жесткого контроля склонны к галлюцинациям и сливу бюджета на API. Наш подход разделяет зоны ответственности ИИ и линейных алгоритмов.
        </p>
      </div>

      {/* COMPARISON PANELS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto px-4">
        
        {/* LEFT PANEL: Linear Automation (Green / Compliant) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111113] p-6 md:p-8 flex flex-col justify-between border-l-2 border-l-emerald-500 hover:border-emerald-500/40 transition-all duration-300 relative overflow-hidden"
          style={{ borderRadius: "16px" }}
        >
          {/* subtle ambient light */}
          <div className="absolute top-0 left-0 w-24 h-24 bg-emerald-500/5 blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1 border border-emerald-500/25 rounded">
                ЛИНЕЙНАЯ АВТОМАТИЗАЦИЯ
              </span>
              <div className="h-7 w-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-3">Предсказуемость и контроль</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Каждый шаг сценария жестко регламентирован. ИИ используется исключительно как обработчик смыслов (квалификация, парсинг данных), а не как автономный контроллер логики.
            </p>

            {/* Steps Flow Mockup */}
            <div className="space-y-3.5 bg-black/30 p-4 border border-white/5 rounded-xl font-mono text-[10px] relative">
              
              {/* Step 1 */}
              <div className={`flex items-center justify-between p-2.5 border transition-all duration-300 rounded ${
                linearStep === 0 
                  ? "bg-emerald-500/10 border-emerald-500/40 text-white shadow-[0_0_10px_rgba(16,185,129,0.1)]" 
                  : "bg-white/5 border-white/5 text-zinc-400"
              }`}>
                <div className="flex items-center gap-3">
                  <span className={linearStep === 0 ? "text-emerald-400 font-bold" : "text-zinc-500"}>[1]</span>
                  <span>Входные данные лида в Telegram</span>
                </div>
                {linearStep === 0 && <span className="text-[8px] uppercase tracking-wider text-emerald-400 animate-pulse">Запуск</span>}
              </div>

              {/* Connector 1 */}
              <div className="flex justify-center my-1">
                <svg width="12" height="18" viewBox="0 0 12 18" fill="none" className="overflow-visible">
                  <path d="M6 0V18" stroke={linearStep === 0 ? "#10B981" : "rgba(255,255,255,0.1)"} strokeWidth="1.5" />
                  <path d="M3 13L6 16L9 13" stroke={linearStep === 0 ? "#10B981" : "rgba(255,255,255,0.1)"} strokeWidth="1.5" strokeLinecap="round" />
                  {linearStep === 0 && (
                    <circle cx="6" cy="9" r="2.5" fill="#10B981" className="animate-ping" />
                  )}
                </svg>
              </div>

              {/* Step 2 */}
              <div className={`flex items-center justify-between p-2.5 border transition-all duration-300 rounded ${
                linearStep === 1 
                  ? "bg-[#E5FF00]/10 border-[#E5FF00]/40 text-white shadow-[0_0_10px_rgba(229,255,0,0.1)]" 
                  : "bg-white/5 border-white/5 text-zinc-400"
              }`}>
                <div className="flex items-center gap-3">
                  <Cpu className={`h-3.5 w-3.5 ${linearStep === 1 ? "text-[#E5FF00]" : "text-zinc-500"}`} />
                  <span>Квалификация через ИИ-модель</span>
                </div>
                {linearStep === 1 && <span className="text-[8px] uppercase tracking-wider text-[#E5FF00] animate-pulse">Обработка</span>}
              </div>

              {/* Connector 2 */}
              <div className="flex justify-center my-1">
                <svg width="12" height="18" viewBox="0 0 12 18" fill="none" className="overflow-visible">
                  <path d="M6 0V18" stroke={linearStep === 1 ? "#E5FF00" : "rgba(255,255,255,0.1)"} strokeWidth="1.5" />
                  <path d="M3 13L6 16L9 13" stroke={linearStep === 1 ? "#E5FF00" : "rgba(255,255,255,0.1)"} strokeWidth="1.5" strokeLinecap="round" />
                  {linearStep === 1 && (
                    <circle cx="6" cy="9" r="2.5" fill="#E5FF00" className="animate-ping" />
                  )}
                </svg>
              </div>

              {/* Step 3 */}
              <div className={`flex items-center justify-between p-2.5 border transition-all duration-300 rounded ${
                linearStep === 2 
                  ? "bg-emerald-500/10 border-emerald-500/40 text-white shadow-[0_0_10px_rgba(16,185,129,0.1)]" 
                  : "bg-white/5 border-white/5 text-zinc-400"
              }`}>
                <div className="flex items-center gap-3">
                  <span className={linearStep === 2 ? "text-emerald-400 font-bold" : "text-zinc-500"}>[3]</span>
                  <span>Запись структурированной анкеты в amoCRM</span>
                </div>
                {linearStep === 2 && <span className="text-[8px] uppercase tracking-wider text-emerald-400 animate-pulse">Запись</span>}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2.5 text-[11px] font-mono text-emerald-400">
            <Zap className="h-3.5 w-3.5" />
            <span>100% предсказуемый расход токенов и времени</span>
          </div>
        </motion.div>

        {/* RIGHT PANEL: Chaotic AI Agents (Red / Non-compliant) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111113] p-6 md:p-8 flex flex-col justify-between border-l-2 border-l-red-500 hover:border-red-500/40 transition-all duration-300 relative overflow-hidden"
          style={{ borderRadius: "16px" }}
        >
          {/* subtle ambient light */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest bg-red-500/10 px-2.5 py-1 border border-red-500/25 rounded">
                ХАОТИЧНЫЕ АГЕНТЫ
              </span>
              <div className="h-7 w-7 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                <X className="h-4 w-4" strokeWidth={2.5} />
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-3">Бесконечные петли и ошибки</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Агент полностью контролирует логику выполнения. При возникновении ошибок API или некорректном ответе модели агент зависает в цикле размышлений, списывая сотни долларов.
            </p>

            {/* Steps Flow Mockup */}
            <div className="relative space-y-3.5 bg-black/30 p-4 border border-white/5 rounded-xl font-mono text-[10px] overflow-hidden min-h-[160px] flex flex-col justify-center">
              
              {/* Premium custom SVG orbit loading loop instead of flat RefreshCw spinner */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <svg width="180" height="180" viewBox="0 0 100 100" fill="none" className="overflow-visible opacity-25">
                  {/* Outer loop guide */}
                  <circle cx="50" cy="50" r="38" stroke="rgba(239, 68, 68, 0.1)" strokeWidth="1" strokeDasharray="3 3" />
                  
                  {/* Glowing orbital tracer */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="38" 
                    stroke="url(#redGrad)" 
                    strokeWidth="1.5" 
                    strokeDasharray="25 150" 
                    strokeLinecap="round"
                    className={chaoticStep === 1 ? "animate-orbit-fast" : "animate-orbit-path"}
                    transform="rotate(-90 50 50)" 
                  />
                  
                  <defs>
                    <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity="1" />
                      <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              
              <div className="relative z-10 space-y-3">
                {/* Step 0 */}
                <div className={`border p-2 rounded text-center transition-all duration-300 ${
                  chaoticStep === 0 
                    ? "bg-red-500/10 border-red-500/40 text-white font-bold" 
                    : "bg-white/5 border-white/5 text-zinc-400"
                }`}>
                  Запрос лида получен
                </div>

                {/* Step 1 & 2 side by side */}
                <div className="flex justify-between items-center gap-3">
                  {/* Think step */}
                  <div className={`flex-1 border p-2 rounded text-center flex items-center justify-center gap-1.5 transition-all duration-300 ${
                    chaoticStep === 1 
                      ? "bg-red-500/10 border-red-500/40 text-white font-bold shadow-[0_0_10px_rgba(239,68,68,0.1)]" 
                      : "bg-white/5 border-white/5 text-zinc-400"
                  }`}>
                    {chaoticStep === 1 && <Loader2 className="h-3.5 w-3.5 text-red-500 animate-spin" />}
                    <span>Агент думает</span>
                  </div>

                  {/* Arrow indicator */}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="shrink-0">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke={chaoticStep === 1 || chaoticStep === 2 ? "#EF4444" : "rgba(255,255,255,0.15)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>

                  {/* Tool step */}
                  <div className={`flex-1 border p-2 rounded text-center transition-all duration-300 ${
                    chaoticStep === 2 
                      ? "bg-red-500/10 border-red-500/40 text-white font-bold" 
                      : "bg-white/5 border-white/5 text-zinc-400"
                  }`}>
                    Вызывает инструмент
                  </div>
                </div>

                {/* Step 3 (Error State) */}
                <div className={`border p-2 rounded text-center transition-all duration-300 ${
                  chaoticStep === 3 
                    ? "bg-red-950/60 border-red-500/60 text-red-400 font-bold shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-pulse" 
                    : "bg-white/5 border-white/5 text-zinc-400"
                }`}>
                  Ошибка парсинга: Повторить цикл размышлений
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2.5 text-[11px] font-mono text-red-400">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Риск утечки данных и неконтролируемые траты бюджета API</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
