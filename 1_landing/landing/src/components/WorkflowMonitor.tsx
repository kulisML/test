import React, { useEffect, useState } from "react";
import { CheckCircle2, Play, Server, Send } from "lucide-react";

export default function WorkflowMonitor() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      title: "1. Входящий лид",
      desc: "Заявка с сайта отправлена в систему",
      icon: Play,
    },
    {
      title: "2. Анализ и классификация",
      desc: "ИИ определяет намерение и сегмент B2B",
      icon: Server,
    },
    {
      title: "3. Экспорт в CRM",
      desc: "Создание сделки и заполнение карточки",
      icon: CheckCircle2,
    },
    {
      title: "4. Отчет в Telegram",
      desc: "Уведомление отправлено в чат РОПа",
      icon: Send,
    }
  ];

  return (
    <div className="bg-[#111111] p-6 border border-white/10 relative shadow-2xl overflow-hidden" style={{ borderRadius: "0px" }}>
      {/* Glow background accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#E5FF00]/5 blur-3xl pointer-events-none" />

      {/* Top Status */}
      <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
            Монитор Воркфлоу
          </span>
        </div>
        <div className="text-[8px] font-mono bg-[#E5FF00]/10 border border-[#E5FF00]/20 text-[#E5FF00] px-1.5 py-0.5 uppercase tracking-widest">
          ONLINE
        </div>
      </div>

      {/* Workflow Steps */}
      <div className="space-y-4 relative">
        {/* Connection line helper */}
        <div className="absolute left-5 top-2 bottom-2 w-[1px] bg-white/5 pointer-events-none" />
        
        {steps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isCompleted = idx < activeStep;
          const Icon = step.icon;
          
          return (
            <div 
              key={idx} 
              className={`flex items-start gap-4 transition-all duration-500 ${
                isActive ? "opacity-100 translate-x-1" : isCompleted ? "opacity-75" : "opacity-35"
              }`}
            >
              {/* Icon Container */}
              <div 
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-500 ${
                  isActive 
                    ? "bg-[#1A1A1A] border-[#E5FF00] text-[#E5FF00] shadow-[0_0_15px_rgba(229,255,0,0.15)]" 
                    : isCompleted 
                      ? "bg-white/5 border-emerald-500/30 text-emerald-400" 
                      : "bg-[#1A1A1A] border-white/5 text-[#9CA3AF]"
                }`}
                style={{ borderRadius: "0px" }}
              >
                <Icon className="h-4 w-4" />
              </div>

              {/* Text Description */}
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`font-sans text-xs font-bold transition-all ${
                    isActive ? "text-white" : isCompleted ? "text-[#9CA3AF]" : "text-[#9CA3AF]/60"
                  }`}>
                    {step.title}
                  </span>
                  {isActive && (
                    <span className="text-[8px] font-mono text-[#E5FF00] uppercase tracking-wider animate-pulse">
                      Выполняется...
                    </span>
                  )}
                  {isCompleted && (
                    <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-wider">
                      Готово
                    </span>
                  )}
                </div>
                <p className={`font-sans text-[11px] leading-snug transition-all ${
                  isActive ? "text-[#9CA3AF]" : "text-[#9CA3AF]/40"
                }`}>
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Real-time stats footer */}
      <div className="mt-6 pt-4 border-t border-white/5 grid grid-cols-3 gap-2 font-mono text-[9px] text-[#9CA3AF]">
        <div className="bg-white/5 p-2 border border-white/5 text-center">
          <div className="text-[#9CA3AF]/60 mb-0.5">Точность RAG</div>
          <div className="text-white font-bold">100%</div>
        </div>
        <div className="bg-white/5 p-2 border border-white/5 text-center">
          <div className="text-[#9CA3AF]/60 mb-0.5">Время отклика</div>
          <div className="text-white font-bold">0.8 сек</div>
        </div>
        <div className="bg-white/5 p-2 border border-white/5 text-center">
          <div className="text-[#9CA3AF]/60 mb-0.5">Линейный цикл</div>
          <div className="text-[#E5FF00] font-bold">Стабилен</div>
        </div>
      </div>
    </div>
  );
}
