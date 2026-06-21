import React, { useRef } from "react";
import { Sparkles, Calendar, BookOpen, UserCheck } from "lucide-react";
import { motion, useInView } from "motion/react";

/*
Reading this as: landing page section for business clients, with an analog marker sketch whiteboard language, leaning toward custom sketch whiteboard.
DESIGN_VARIANCE: 9
MOTION_INTENSITY: 6
VISUAL_DENSITY: 4
*/

export default function LofiBoard() {
  const highlightRef = useRef(null);
  const isHighlightInView = useInView(highlightRef, { once: true, amount: 0.5 });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 150, damping: 15 } 
    }
  };

  return (
    <div id="lofi-induction" className="relative z-10 py-16">
      {/* WHITEBOARD OUTER BOARD MOCK */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full bg-[#FFFDF0] p-6 md:p-12 text-[#1A1A1A] relative shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] select-none"
        style={{
          border: "2px solid #2563EB",
          borderRadius: "4px"
        }}
      >
        {/* Whiteboard Metal Screws Decoration */}
        <div className="absolute top-3 left-3 w-4 h-4 rounded-full border border-blue-600 bg-gray-200 shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
        </div>
        <div className="absolute top-3 right-3 w-4 h-4 rounded-full border border-blue-600 bg-gray-200 shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
        </div>
        <div className="absolute bottom-3 left-3 w-4 h-4 rounded-full border border-blue-600 bg-gray-200 shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
        </div>
        <div className="absolute bottom-3 right-3 w-4 h-4 rounded-full border border-blue-600 bg-gray-200 shadow-inner flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
        </div>

        {/* Dynamic Badge Doodles in Marker Blue */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#2563EB] pb-6 mb-8 select-none">
          <div className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider font-bold text-[#2563EB]">
            <span>[ ANALOG WHITEBOARD EXCEPTION ]</span>
          </div>
          <div 
            className="px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB] bg-[#2563EB]/10 border border-[#2563EB] relative overflow-hidden"
            style={{ borderRadius: "2px" }}
          >
            ★ Ограниченный тираж
          </div>
        </div>

        {/* CONTAINER GRID FOR WHITEBOARD METRICS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Content Side: 7 cols */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* DISPLAY-MD HEADER FOR LOFI */}
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A] leading-tight mb-4 font-sans">
                Хотите научиться делать это самостоятельно?
              </h2>

              {/* CURRICULUM DESCRIPTION (Russian) */}
              <p className="text-sm md:text-base text-[#1A1A1A] opacity-90 leading-relaxed font-sans mb-6">
                Приглашаем вас на{" "}
                <span 
                  ref={highlightRef}
                  className="relative inline-block px-1 text-black font-semibold"
                >
                  {/* Glowing draw highlight animation */}
                  <motion.span 
                    className="absolute inset-0 bg-[#E5FF00]/50 -z-10"
                    initial={{ width: 0 }}
                    animate={isHighlightInView ? { width: "100%" } : { width: 0 }}
                    transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
                    style={{ originX: 0 }}
                  />
                  6-недельный сугубо практический курс-интенсив по AI-автоматизации
                </span>
                . Никакой «воды» и пустой теории. 
                Вместе с наставником с нуля собираем и тестируем рабочих Telegram-ботов, настраиваем сложные продуктовые ворки для n8n и связываем нейросети в единый стек через ИИ-помощников вроде Claude Code.
              </p>

              {/* COURSE PILLARS (3 items dhoodled like whiteboard list) */}
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
              >
                {/* Week 1-2 */}
                <motion.div 
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 10px 20px -5px rgba(37, 99, 235, 0.1)",
                    borderColor: "#2563EB"
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="border border-[#2563EB]/30 p-4 bg-white transition-all duration-300" 
                  style={{ borderRadius: "2px" }}
                >
                  <div className="flex items-center gap-2 mb-2 text-[#2563EB]">
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span className="font-bold text-xs font-mono uppercase">WEEK 1-2</span>
                  </div>
                  <span className="text-xs font-bold font-sans text-black block mb-1">Bots & Webhooks</span>
                  <p className="text-[11px] text-[#1A1A1A]/80 font-sans leading-relaxed">
                    Сборка Telegram-ботов, квалификация и юридические согласия по ФЗ-152.
                  </p>
                </motion.div>

                {/* Week 3-4 */}
                <motion.div 
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 10px 20px -5px rgba(37, 99, 235, 0.1)",
                    borderColor: "#2563EB"
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="border border-[#2563EB]/30 p-4 bg-white transition-all duration-300" 
                  style={{ borderRadius: "2px" }}
                >
                  <div className="flex items-center gap-2 mb-2 text-[#2563EB]">
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span className="font-bold text-xs font-mono uppercase">WEEK 3-4</span>
                  </div>
                  <span className="text-xs font-bold font-sans text-black block mb-1">n8n Workflows</span>
                  <p className="text-[11px] text-[#1A1A1A]/80 font-sans leading-relaxed">
                    Проектирование условных цепочек, роутеров, интеграция CRM и Notion API.
                  </p>
                </motion.div>

                {/* Week 5-6 */}
                <motion.div 
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 10px 20px -5px rgba(37, 99, 235, 0.1)",
                    borderColor: "#2563EB"
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="border border-[#2563EB]/30 p-4 bg-white transition-all duration-300" 
                  style={{ borderRadius: "2px" }}
                >
                  <div className="flex items-center gap-2 mb-2 text-[#2563EB]">
                    <Calendar className="h-4 w-4 shrink-0" />
                    <span className="font-bold text-xs font-mono uppercase">WEEK 5-6</span>
                  </div>
                  <span className="text-xs font-bold font-sans text-black block mb-1">RAG / Agents</span>
                  <p className="text-[11px] text-[#1A1A1A]/80 font-sans leading-relaxed">
                    Обучение баз знаний на PDF-регламентах и деплой через Claude Code.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* BADGE SCARCITY (uppercase, scarcity badge style) */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span 
                className="inline-block bg-[#FCA5A5] border-2 border-red-600 px-3 py-1.5 text-xs text-red-900 uppercase font-black tracking-widest font-sans"
                style={{ transform: "rotate(-1deg)" }}
              >
                Всего 20 мест на поток!
              </span>
              <span className="text-xs font-bold font-mono text-[#2563EB]">
                ➔ (10 мест уже забронировано и оплачено)
              </span>
            </div>
          </div>

          {/* Right Action Side: 5 cols. Styled like a dynamic sticky post-it note */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, rotate: -2, y: 15 }}
              whileInView={{ opacity: 1, rotate: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ rotate: 0, scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="bg-[#FFFFD0] p-6 md:p-8 text-[#1A1A1A] h-full shadow-lg flex flex-col justify-between origin-top-left cursor-default"
              style={{
                border: "2px solid #2563EB",
                borderRadius: "2px"
              }}
            >
              {/* Pin / Tape simulation */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-5 bg-red-500/75 rounded-sm skew-x-12 select-none shadow-sm flex items-center justify-center">
                <div className="w-10 h-[1px] bg-red-600/10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] font-mono block mb-2">
                  ✓ НАСТАВНИЧЕСТВО БЛАНК
                </span>
                <h4 className="text-lg font-bold text-black border-b border-dashed border-[#2563EB]/40 pb-2 mb-4 leading-snug">
                  Заявка на 6-недельное обучение
                </h4>

                <div className="space-y-4">
                  <p className="text-xs text-[#1A1A1A]/90 leading-relaxed font-sans">
                    Нажмите кнопку ниже, чтобы перейти в нашего официального Telegram-бота, забронировать финальную скидку в 20% и получить подробную программу интенсива.
                  </p>
                  
                  <a
                    href="https://t.me/VladimirAI_test_bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#1A1A1A] text-[#FFFDF0] hover:bg-[#2563EB] hover:text-white transition-all duration-300 font-bold uppercase tracking-wider py-4 px-6 text-sm flex items-center justify-center gap-2 select-none active:scale-[0.98]"
                    style={{
                      borderRadius: "2px",
                      display: "flex"
                    }}
                  >
                    <UserCheck className="h-4 w-4 shrink-0" />
                    Перейти в бота @VladimirAI_test_bot
                  </a>

                  <div className="mt-4 text-center">
                    <a 
                      href="https://t.me/VladimirAI_test_bot?start=syllabus"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] font-bold text-[11px] uppercase underline decoration-2 underline-offset-4 hover:text-black transition-colors"
                    >
                      Получить учебную программу (PDF)
                    </a>
                  </div>
                </div>
              </div>

              {/* Whiteboard Doodle Signature at Card Footer */}
              <div className="mt-4 border-t border-dashed border-[#2563EB]/30 pt-3 flex items-center justify-between text-[10px] font-mono text-[#2563EB]">
                <span>MEMBER_ID: #LOFIINT_6</span>
                <span>STATUS: RESERVED_OK</span>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Bottom marker wipes dhoodles */}
        <div className="absolute -bottom-3 right-5 select-none hidden sm:flex items-center gap-2 bg-[#FFFDF0] px-3 border border-blue-600/30 font-mono text-[9px] text-[#2563EB] uppercase">
          <span>✍ Blue marker design layer v1.0</span>
        </div>
      </motion.div>
    </div>
  );
}
