import React from "react";
import { Bot, Network, ShieldCheck, Check, MessageSquare, ArrowRight, Activity, Cpu, Zap, FileText, Lock, Sparkles, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

/*
Reading this as: landing page section for business clients, with a glassy dark tech language, leaning toward custom Tailwind v4 utilities + Motion.
DESIGN_VARIANCE: 8
MOTION_INTENSITY: 6
VISUAL_DENSITY: 4
*/

interface MockupProps {
  delay: number;
  children: React.ReactNode;
}

function PhoneMockup({ delay, children }: MockupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[310px] mx-auto group"
    >
      {/* Outer phone body with gradient edge highlight - Gradient Border Shell technique */}
      <div 
        className="relative p-[10px] bg-black/95 shadow-[0_25px_60px_rgba(0,0,0,0.85)] transition-all duration-300 group-hover:shadow-[0_25px_60px_rgba(255,59,141,0.12)]"
        style={{
          borderRadius: "38px",
          background: "radial-gradient(circle at 78% 30%, rgba(255, 59, 141, 0.35), rgba(0, 0, 0, 0) 45%), linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02))",
          border: "1px solid rgba(255, 255, 255, 0.08)"
        }}
      >
        {/* Inner phone bezel layer */}
        <div className="bg-[#070709] p-2 relative" style={{ borderRadius: "30px" }}>
          
          {/* Dynamic Island / Notch */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4 bg-[#020203] rounded-full z-20 flex items-center justify-center">
            <div className="h-1 w-6 bg-zinc-800 rounded-full mr-2"></div>
            <div className="h-1.5 w-1.5 bg-zinc-900 rounded-full"></div>
          </div>

          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function MobileMockups() {
  return (
    <div className="relative z-10 py-20 border-t border-white/5 bg-[#17171C]">
      {/* Inline styles for custom premium flow animations */}
      <style>{`
        @keyframes flow-line {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-flow-line {
          stroke-dasharray: 6, 4;
          animation: flow-line 1.2s linear infinite;
        }
      `}</style>

      {/* SECTION HEADER */}
      <div className="mb-16 text-left max-w-7xl mx-auto px-4">
        <span className="text-[10px] font-mono tracking-widest text-[#FF3B8D] bg-[#FF3B8D]/10 px-3 py-1 border border-[#FF3B8D]/25 font-bold uppercase select-none">
          ИНТЕРФЕЙСЫ РЕШЕНИЙ В ДЕЙСТВИИ (КЕЙСЫ)
        </span>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl font-sans">
          Как это выглядит для пользователя?
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-[#9CA3AF] leading-relaxed">
          Автоматизация - это не просто невидимые скрипты на сервере. Оцените премиальные интерфейсы ИИ-агентов и интерактивных воркфлоу на экранах смартфонов ваших клиентов и сотрудников.
        </p>
      </div>

      {/* MOBILE DEVICE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        
        {/* SCREEN 1: Telegram Bot Qualifier */}
        <PhoneMockup delay={0.1}>
          {/* Screen Canvas */}
          <div className="bg-[#0B0A11] text-zinc-300 font-sans p-4 pt-8 flex flex-col justify-between overflow-hidden relative" style={{ borderRadius: "22px", height: "450px" }}>
            {/* Background gradient glares */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#FF3B8D]/8 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#FF7A45]/4 rounded-full blur-3xl pointer-events-none" />

            {/* Status bar */}
            <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 mb-4 select-none relative z-10">
              <span>09:41</span>
              <div className="flex items-center gap-1">
                <span>LTE</span>
                <div className="h-3 w-5 border border-zinc-800 p-0.5 rounded flex items-center">
                  <div className="h-full w-3.5 bg-[#FF3B8D]" />
                </div>
              </div>
            </div>

            {/* Telegram Bot Header */}
            <div className="flex items-center gap-2.5 pb-3 border-b border-white/5 mb-3 relative z-10">
              <div className="h-8 w-8 bg-[#FF3B8D]/15 border border-[#FF3B8D]/30 flex items-center justify-center text-[#FF3B8D] rounded-full shrink-0">
                <Bot className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white leading-tight">Бот-Квалификатор</span>
                <span className="text-[8px] text-[#FF3B8D] font-semibold tracking-wider uppercase flex items-center gap-1">
                  <span className="h-1 w-1 bg-[#FF3B8D] rounded-full animate-ping" />
                  ИИ-Агент
                </span>
              </div>
            </div>

            {/* Chat View Area */}
            <div className="flex-1 space-y-3 overflow-y-auto mb-2 pr-0.5 relative z-10 scrollbar-none" style={{ scrollbarWidth: "none" }}>
              {/* User Message */}
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 text-zinc-300 text-[10px] py-2 px-3 rounded-2xl rounded-tl-sm max-w-[85%] leading-relaxed">
                  Здравствуйте. Даю согласие на обработку моих персональных данных.
                </div>
              </div>

              {/* Bot Message */}
              <div className="flex justify-start">
                <div className="bg-[#FF3B8D]/10 border border-[#FF3B8D]/25 text-[#FFD6E8] text-[10px] py-2 px-3 rounded-2xl rounded-tl-sm max-w-[85%] leading-relaxed">
                  Принято. Какая у вас ниша бизнеса и какой текущий объем входящих лидов в месяц?
                </div>
              </div>

              {/* User Reply */}
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-[#FF3B8D] to-[#FF7A45] text-white text-[10px] py-2 px-3 rounded-2xl rounded-tr-sm max-w-[85%] leading-relaxed font-semibold shadow-[0_0_12px_rgba(255,59,141,0.25)]">
                  B2B услуги, около 50 лидов. Много нецелевых запросов, тратим время.
                </div>
              </div>
            </div>

            {/* CRM Notification Card Overlay */}
            <div 
              className="bg-[#141021]/95 border border-[#FF3B8D]/30 shadow-[0_10px_30px_rgba(0,0,0,0.6)] p-3 rounded-xl mb-2 flex flex-col gap-1 border-l-2 border-l-[#FF3B8D] relative z-10"
              style={{ backdropFilter: "blur(8px)" }}
            >
              <div className="flex items-center gap-1.5 select-none">
                <Sparkles className="h-3 w-3 text-[#FF3B8D]" />
                <span className="text-[9px] font-extrabold text-[#FF3B8D] uppercase tracking-wider">
                  Квалификация завершена
                </span>
              </div>
              <p className="text-[9px] text-zinc-400 leading-relaxed font-medium">
                Профиль клиента сформирован. Соответствие CA: <strong className="text-white">94%</strong>. Карточка создана в amoCRM.
              </p>
            </div>

            {/* Chat Input Sim */}
            <div className="border-t border-white/5 pt-2 flex items-center justify-between text-zinc-600 relative z-10">
              <span className="text-[9px] font-medium">Напишите сообщение...</span>
              <ArrowRight className="h-3 w-3 text-[#FF3B8D]" />
            </div>

          </div>
        </PhoneMockup>

        {/* SCREEN 2: Workflow Logic Monitor */}
        <PhoneMockup delay={0.25}>
          {/* Screen Canvas */}
          <div className="bg-[#0B0A11] text-zinc-300 font-sans p-4 pt-8 flex flex-col justify-between overflow-hidden relative" style={{ borderRadius: "22px", height: "450px" }}>
            {/* Background gradient glares */}
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#FF3B8D]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-[#FF7A45]/8 rounded-full blur-3xl pointer-events-none" />

            {/* Status bar */}
            <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 mb-4 select-none relative z-10">
              <span>09:41</span>
              <div className="flex items-center gap-1">
                <span>LTE</span>
                <div className="h-3 w-5 border border-zinc-800 p-0.5 rounded flex items-center">
                  <div className="h-full w-3.5 bg-[#FF3B8D]" />
                </div>
              </div>
            </div>

            {/* Pipeline Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3 relative z-10">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-white/5 border border-white/10 flex items-center justify-center text-[#FF3B8D] rounded-full shrink-0">
                  <Activity className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white leading-tight">n8n Pipeline</span>
                  <span className="text-[7px] text-[#FF3B8D] font-mono tracking-widest uppercase">prod_instance</span>
                </div>
              </div>
              <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 font-bold uppercase border border-emerald-500/25" style={{ borderRadius: "4px" }}>
                Active (200 OK)
              </span>
            </div>

            {/* Workflow node graph simulation with SVG paths */}
            <div className="flex-1 flex flex-col justify-center items-center py-2 select-none relative z-10 w-full">
              
              {/* SVG connection lines overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <path 
                  d="M 141 38 L 141 98" 
                  fill="none" 
                  stroke="rgba(255, 59, 141, 0.2)" 
                  strokeWidth="2"
                />
                <path 
                  d="M 141 38 L 141 98" 
                  fill="none" 
                  stroke="#FF3B8D" 
                  strokeWidth="2" 
                  className="animate-flow-line"
                />
                <path 
                  d="M 141 133 L 141 193" 
                  fill="none" 
                  stroke="rgba(255, 59, 141, 0.2)" 
                  strokeWidth="2"
                />
                <path 
                  d="M 141 133 L 141 193" 
                  fill="none" 
                  stroke="#FF3B8D" 
                  strokeWidth="2" 
                  className="animate-flow-line"
                />
              </svg>

              {/* Node Box 1 */}
              <div className="bg-[#12111A] border border-white/10 p-2.5 rounded-xl flex items-center justify-between w-full max-w-[220px] z-10 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-[#FF3B8D]/20 border border-[#FF3B8D]/40 flex items-center justify-center text-[#FF3B8D] text-[10px] font-mono font-bold font-semibold">In</div>
                  <span className="text-[10px] font-bold text-white font-mono">Notion Trigger</span>
                </div>
                <span className="text-[8px] font-mono text-emerald-400 uppercase font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">fired</span>
              </div>

              {/* Vertical Spacing for SVG */}
              <div className="h-9" />

              {/* Node Box 2 */}
              <div className="bg-[#12111A] border border-white/10 p-2.5 rounded-xl flex items-center justify-between w-full max-w-[220px] z-10 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-[10px] font-mono font-semibold">GS</div>
                  <span className="text-[10px] font-bold text-white font-mono">Google Sheets</span>
                </div>
                <span className="text-[8px] font-mono text-emerald-400 uppercase font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">updated</span>
              </div>

              {/* Vertical Spacing for SVG */}
              <div className="h-9" />

              {/* Node Box 3 */}
              <div className="bg-[#12111A] border border-white/10 p-2.5 rounded-xl flex items-center justify-between w-full max-w-[220px] z-10 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 text-[10px] font-mono font-semibold">Tg</div>
                  <span className="text-[10px] font-bold text-white font-mono">Telegram Node</span>
                </div>
                <span className="text-[8px] font-mono text-emerald-400 uppercase font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">active</span>
              </div>

            </div>

            {/* Metric Card at bottom */}
            <div 
              className="bg-gradient-to-b from-[#181126] to-[#0D0B14] border border-[#FF3B8D]/25 p-3 rounded-xl mb-1 select-none flex flex-col gap-1 shadow-2xl relative z-10"
              style={{ backdropFilter: "blur(8px)" }}
            >
              <span className="text-[9px] font-mono uppercase text-[#FF3B8D] font-bold block">
                Аналитика эффективности:
              </span>
              <p className="text-[9.5px] font-medium text-zinc-300 leading-relaxed">
                Автопостинг и отчетность запущены. Сэкономлено: <strong className="text-white font-bold">14 часов</strong> ручной работы за неделю.
              </p>
            </div>

          </div>
        </PhoneMockup>

        {/* SCREEN 3: Secure RAG Chat */}
        <PhoneMockup delay={0.4}>
          {/* Screen Canvas */}
          <div className="bg-[#0B0A11] text-zinc-300 font-sans p-4 pt-8 flex flex-col justify-between overflow-hidden relative" style={{ borderRadius: "22px", height: "450px" }}>
            {/* Background gradient glares */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#FF3B8D]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#FF7A45]/8 rounded-full blur-3xl pointer-events-none" />

            {/* Status bar */}
            <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 mb-4 select-none relative z-10">
              <span>09:41</span>
              <div className="flex items-center gap-1">
                <span>LTE</span>
                <div className="h-3 w-5 border border-zinc-800 p-0.5 rounded flex items-center">
                  <div className="h-full w-3.5 bg-[#FF3B8D]" />
                </div>
              </div>
            </div>

            {/* RAG Header */}
            <div className="flex items-center gap-2.5 pb-3 border-b border-white/5 mb-3 relative z-10">
              <div className="h-8 w-8 bg-[#FF3B8D]/10 border border-[#FF3B8D]/25 flex items-center justify-center text-[#FF3B8D] rounded-full shrink-0">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white leading-none">База Знаний</span>
                <span className="text-[7px] text-[#FF3B8D] font-mono tracking-widest uppercase leading-none mt-1">secured_rag_cluster</span>
              </div>
            </div>

            {/* Chat messages */}
            <div className="flex-1 space-y-3 overflow-y-auto mb-2 pr-0.5 relative z-10 scrollbar-none" style={{ scrollbarWidth: "none" }}>
              
              {/* User Prompt */}
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 text-zinc-300 text-[10px] py-2 px-3 rounded-2xl rounded-tl-sm max-w-[90%] leading-relaxed">
                  <strong className="text-white block mb-0.5">Сотрудник:</strong>
                  "Каков регламент отправки NDA для новых B2B клиентов из ЕС?"
                </div>
              </div>

              {/* AI Secure Output */}
              <div className="flex justify-start">
                <div className="bg-[#FF3B8D]/5 border border-[#FF3B8D]/20 text-[#FFF0F5] text-[10px] p-3 rounded-2xl rounded-tl-sm max-w-[95%] leading-relaxed">
                  <strong className="text-[#FF3B8D] block mb-0.5">ИИ-Ассистент:</strong>
                  "Согласно разделу 4 Юридического регламента компании: отправка выполняется строго до первого созвона через DocuSign..."
                </div>
              </div>

            </div>

            {/* Verification Badge */}
            <div 
              className="bg-emerald-950/40 border border-emerald-500/35 p-2.5 rounded-xl mb-1 flex items-center gap-2 select-none relative z-10"
              style={{ backdropFilter: "blur(8px)" }}
            >
              <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span className="text-[8.5px] font-bold text-emerald-400 uppercase tracking-tight leading-normal">
                Ответ верифицирован базой знаний. Галлюцинации: 0%
              </span>
            </div>

          </div>
        </PhoneMockup>

      </div>
    </div>
  );
}
