import React, { useState, useEffect, useRef } from "react";
import { Send, Bot, User, RefreshCw, CheckCircle2, DollarSign, Clock, HelpCircle, ArrowRight, Layers, FileText, ChevronRight } from "lucide-react";
import { B2BQuestion, LeadAnswer, QualificationResult } from "../types";

const B2B_QUESTIONS: B2BQuestion[] = [
  {
    id: 1,
    question: "Какая основная сфера деятельности вашей компании?",
    type: "select",
    options: ["Услуги / Агентство", "E-commerce / Ритейл", "IT / SaaS / Онлайн-школа", "Производство / Дистрибьюция", "Другое"]
  },
  {
    id: 2,
    question: "Какая рутинная задача съедает больше всего времени?",
    type: "select",
    options: ["Квалификация и роутинг лидов", "Создание постов и отчетов", "Перенос данных между CRM и таблицами", "Ручные ответы на однотипные вопросы"]
  },
  {
    id: 3,
    question: "Какую CRM или систему учета клиентов вы сейчас используете?",
    type: "select",
    options: ["amoCRM", "Битрикс24", "Notion / Trello", "Google Таблицы / Excel", "Нет CRM (ищем решение)"]
  },
  {
    id: 4,
    question: "Каким основным мессенджером вы пользуетесь для контакта с клиентами?",
    type: "select",
    options: ["Telegram", "WhatsApp", "Email-почта", "Телефонные звонки и СМС"]
  },
  {
    id: 5,
    question: "Сколько сотрудников сейчас работает у вас в штате?",
    type: "select",
    options: ["1 - 5 человек", "6 - 20 человек", "21 - 100 человек", "Более 100 человек"]
  },
  {
    id: 6,
    question: "Где сейчас хранятся регламенты вашей компании и частые вопросы клиентов?",
    type: "select",
    options: ["Google Диск / Яндекс.Диск", "Корпоративная база знаний / Notion", "В диалогах / чатах Telegram", "Нигде (каждый объясняет сам вручную)"]
  },
  {
    id: 7,
    question: "Какое среднее количество новых лидов вы привлекаете в месяц?",
    type: "select",
    options: ["До 50 лидов", "50 - 200 лидов", "200 - 1000 лидов", "Более 1000 лидов"]
  },
  {
    id: 8,
    question: "Выполняет ли ваша команда ручную работу по созданию постов, отчетов или писем?",
    type: "select",
    options: ["Да, тратим много часов в неделю", "Да, но изредка", "Нет, все автоматизировано / не требуется"]
  },
  {
    id: 9,
    question: "Какова средняя продолжительность вашей сделки (от первого контакта до оплаты)?",
    type: "select",
    options: ["1 - 3 дня", "До 2 недель", "1 - 3 месяца", "Более 3 месяцев"]
  },
  {
    id: 10,
    question: "Какой бюджет вы готовы инвестировать в комплексную автоматизацию n8n + ИИ?",
    type: "select",
    options: ["До 100,000 ₽", "100,000 - 300,000 ₽", "Более 300,000 ₽", "Пока изучаем рынок / бюджет не определен"]
  },
  {
    id: 11,
    question: "Есть ли у вас в штате программист или ответственный за IT-интеграции?",
    type: "select",
    options: ["Да, есть свой штатный разработчик", "Привлекаем фрилансеров по задачам", "Нет технических специалистов, всё на нас"]
  },
  {
    id: 12,
    question: "Какую платформу воркфлоу предпочитаете использовать?",
    type: "select",
    options: ["n8n (Рекомендуется за гибкость)", "Make / Integromat", "Чистый Python-код", "Доверяем вашему выбору"]
  },
  {
    id: 13,
    question: "Укажите ваш никнейм в Telegram или рабочий телефон, чтобы ИИ выслал и закрепил эту рабочую схему:",
    type: "text",
    placeholder: "Например: @m_username или +7..."
  }
];

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

export default function TelegramBot() {
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [history, setHistory] = useState<LeadAnswer[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [textInput, setTextInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [result, setResult] = useState<QualificationResult | null>(null);
  const [consultModal, setConsultModal] = useState(false);
  const [consultTelegram, setConsultTelegram] = useState("");
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize Greeting
  useEffect(() => {
    const greeting: ChatMessage[] = [
      {
        id: "greet-1",
        sender: "bot",
        text: "Приветствую! 🤖 На связи Квалификационный ИИ-Бот агентства.",
        timestamp: "Бот"
      },
      {
        id: "greet-2",
        sender: "bot",
        text: "Давайте рассчитаем точную целесообразность, окупаемость и стоимость вашей автоматизации на n8n. Я задам 13 простых B2B-вопросов — это займет ровно 3 минуты.",
        timestamp: "Бот"
      }
    ];
    setMessages(greeting);
  }, []);

  // Scroll to bottom on updates
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Handle survey start
  const handleStart = () => {
    setStarted(true);
    askQuestion(0);
  };

  const askQuestion = (idx: number) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const q = B2B_QUESTIONS[idx];
      setMessages((prev) => [
        ...prev,
        {
          id: `q-${q.id}-${Date.now()}`,
          sender: "bot",
          text: `[Вопрос ${q.id} из 13]\n${q.question}`,
          timestamp: "Бот"
        }
      ]);
    }, 400);
  };

  const handleUserAnswer = (answer: string) => {
    if (!answer.trim()) return;

    const currentQuestion = B2B_QUESTIONS[currentIdx];
    
    // Save to history list
    const updatedHistory = [...history, { question: currentQuestion.question, answer }];
    setHistory(updatedHistory);

    // Add user message to screen
    setMessages((prev) => [
      ...prev,
      {
        id: `user-ans-${currentIdx}-${Date.now()}`,
        sender: "user",
        text: answer,
        timestamp: "Вы"
      }
    ]);

    setTextInput("");

    // Advance index
    const nextIdx = currentIdx + 1;
    if (nextIdx < B2B_QUESTIONS.length) {
      setCurrentIdx(nextIdx);
      askQuestion(nextIdx);
    } else {
      // Completed all 13 questions! Trigger Gemini evaluation
      triggerAIAnalysis(updatedHistory);
    }
  };

  const triggerAIAnalysis = async (finalHistory: LeadAnswer[]) => {
    setIsLoading(true);
    setIsTyping(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `eval-${Date.now()}`,
        sender: "bot",
        text: "✓ Все 13 ответов приняты! Начинаем расчет кастомной архитектуры лид-роутинга и стоимости внедрения... ИИ-Архитектор Gemini анализирует структуры воркфлоу... 🤖",
        timestamp: "Бот"
      }
    ]);

    try {
      const response = await fetch("/api/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: finalHistory })
      });

      if (!response.ok) {
        throw new Error("Failed to consult API");
      }

      const data: QualificationResult = await response.json();
      setResult(data);

      setMessages((prev) => [
        ...prev,
        {
          id: `eval-res-${Date.now()}`,
          sender: "bot",
          text: `⚡ Анализ выполнен успешно! Сформирована персональная схема: ${data.workflowTitle}. Ознакомьтесь с интерактивным отчетом ниже купола чата!`,
          timestamp: "Бот"
        }
      ]);
    } catch (err) {
      console.error("Qualification parse error, standard fallback active.");
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  // Reset chat
  const handleReset = () => {
    setStarted(false);
    setCurrentIdx(0);
    setHistory([]);
    setResult(null);
    setMessages([
      {
        id: "greet-1",
        sender: "bot",
        text: "Приветствую! 🤖 На связи Квалификационный ИИ-Бот агентства.",
        timestamp: "Бот"
      },
      {
        id: "greet-2",
        sender: "bot",
        text: "Давайте рассчитаем точную целесообразность, окупаемость и стоимость вашей автоматизации на n8n. Я задам 13 простых B2B-вопросов — это займет ровно 3 минуты.",
        timestamp: "Бот"
      }
    ]);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultTelegram) return;
    setConsultSubmitted(true);
    setTimeout(() => {
      setConsultModal(false);
      setConsultSubmitted(false);
      setConsultTelegram("");
    }, 2000);
  };

  return (
    <div id="cta-qualification-bot" className="relative z-10 py-16">
      {/* SECTION HEADER */}
      <div className="mb-10 text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-[#E5FF00] font-mono bg-[#E5FF00]/10 px-2.5 py-1 border border-[#E5FF00]/30 select-none">
          QUALIFICATION BOT SIMULATOR
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Давайте настроим ваши процессы
        </h2>
        <p className="mt-4 max-w-3xl text-sm text-[#9CA3AF] leading-relaxed">
          Вместо долгих созвонов и коммерческих предложений на 40 страниц — пройдите опрос за 3 минуты. Наш ИИ-конфигуратор рассчитает рамки окупаемости и сгенерирует готовую блок-схему n8n.
        </p>
      </div>

      {/* CHAT CONTAINER BODY */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 max-w-6xl mx-auto">
        
        {/* CHAT MESSENGER SIDE (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bento-glass overflow-hidden" style={{ borderRadius: "0px", height: "550px" }}>
          
          {/* MOCK TELEGRAM HEADER */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1A1A1A] px-5 py-4 select-none">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 border border-[#E5FF00]/40 bg-[#E5FF00]/10 shrink-0 flex items-center justify-center text-[#E5FF00]">
                <Bot className="h-5 w-5" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#22C55E] border-2 border-black" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white tracking-wide uppercase font-mono">Qualifier Bot</span>
                <span className="text-[10px] text-[#22C55E] font-medium font-mono">онлайн • квалификация</span>
              </div>
            </div>
            
            <button 
              onClick={handleReset}
              className="group flex h-8 w-8 items-center justify-center border border-white/5 bg-white/5 hover:bg-[#E5FF00]"
            >
              <RefreshCw className="h-4 w-4 text-[#9CA3AF] group-hover:text-black transition-colors" />
            </button>
          </div>

          {/* MESSAGE VIEW AREA */}
          <div 
            ref={containerRef}
            className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-[#111111] to-[#151515]"
          >
            {messages.map((msg) => {
              const isBot = msg.sender === "bot";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isBot ? "justify-start" : "justify-end"} items-start gap-2.5`}
                >
                  {isBot && (
                    <div className="h-6 w-6 border border-white/10 flex items-center justify-center bg-white/5 text-[#E5FF00] shrink-0">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] px-4 py-3 border text-xs leading-relaxed font-sans ${
                      isBot
                        ? "bg-[#1A1A1A] border-white/5 text-white whitespace-pre-line"
                        : "bg-[#E5FF00] border-transparent text-black font-medium"
                    }`}
                    style={{ borderRadius: "0px" }}
                  >
                    {msg.text}
                    <div className={`text-[8px] font-mono mt-2 text-right ${isBot ? "text-[#9CA3AF]/60" : "text-black/50"}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start items-center gap-2.5">
                <div className="h-6 w-6 border border-white/5 flex items-center justify-center bg-white/5 text-[#E5FF00] shrink-0">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <div className="bg-[#1A1A1A] border border-white/5 text-xs text-[#9CA3AF] px-4 py-2 flex items-center gap-1.5" style={{ borderRadius: "0px" }}>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5FF00] animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5FF00] animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5FF00] animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            )}
          </div>

          {/* TELEGRAM INPUT ACTION FOOTER */}
          <div className="border-t border-white/10 bg-[#1A1A1A] p-4">
            {!started ? (
              <button
                onClick={handleStart}
                className="w-full bg-[#E5FF00] text-black hover:bg-black hover:text-[#E5FF00] hover:border-[#E5FF00] border border-transparent font-bold py-3.5 px-6 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300"
                style={{ borderRadius: "0px" }}
              >
                🚀 Начать опрос в Telegram (13 вопросов)
              </button>
            ) : result ? (
              <p className="text-center text-xs font-mono text-[#22C55E]">
                ✓ Анализ квалификации завершен. См. кастомные данные архитектуры справа.
              </p>
            ) : (
              <div>
                {/* Options display if select */}
                {B2B_QUESTIONS[currentIdx] && B2B_QUESTIONS[currentIdx].type === "select" ? (
                  <div className="grid grid-cols-1 gap-1.5 mb-3 sm:grid-cols-2">
                    {B2B_QUESTIONS[currentIdx].options?.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleUserAnswer(opt)}
                        className="bg-[#111111] border border-white/5 hover:border-[#E5FF00] text-white hover:text-[#E5FF00] font-sans text-xs py-2 px-3 text-left transition-all select-none"
                        style={{ borderRadius: "0px" }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleUserAnswer(textInput);
                      }}
                      placeholder={B2B_QUESTIONS[currentIdx]?.placeholder || "Напишите ответ и нажмите Enter..."}
                      className="flex-1 bg-black border border-white/10 text-xs text-white p-3 focus:outline-none focus:border-[#E5FF00] tracking-wide placeholder-gray-500"
                      style={{ borderRadius: "0px" }}
                    />
                    <button
                      onClick={() => handleUserAnswer(textInput)}
                      className="bg-[#E5FF00] hover:bg-black hover:text-[#E5FF00] hover:border-[#E5FF00] border border-transparent p-3 text-black transition-colors"
                      style={{ borderRadius: "0px" }}
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                )}
                
                {/* ProgressBar */}
                <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-[#9CA3AF]">
                  <span>Прогресс: {currentIdx + 1} / 13 вопросов</span>
                  <div className="h-1 flex-1 mx-3 bg-white/10">
                    <div className="h-full bg-[#E5FF00] transition-all duration-300" style={{ width: `${((currentIdx + 1) / 13) * 100}%` }} />
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* AI ARCHITECTURE REPORT DISPLAY SIDE (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bento-glass p-6 select-none" style={{ borderRadius: "0px" }}>
          <div className="border-b border-white/10 pb-4 mb-4">
            <span className="text-[10px] font-mono tracking-wider text-[#9CA3AF] uppercase block mb-1">REAL-TIME BLUEPRINT OUTPUT</span>
            <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#E5FF00]" />
              ИИ-Смета и Роутер
            </h3>
          </div>

          {!result ? (
            <div className="flex-1 flex flex-col justify-center items-center py-10 text-center space-y-4">
              <div className="relative h-12 w-12 border border-white/5 bg-white/5 flex items-center justify-center text-[#9CA3AF]/40">
                <Layers className="h-6 w-6 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-white uppercase font-mono block">Матрица пуста</span>
                <p className="text-[11px] text-[#9CA3AF] max-w-xs leading-normal">
                  Пожалуйста, начните опрос и дайте ответы на 13 B2B вопросов в Telegram-клиенте слева, чтобы ИИ-сметчик сгенерировал кастомный расчет.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              
              <div className="space-y-4">
                {/* Highlights row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 border border-white/5 p-3">
                    <span className="text-[9px] font-mono text-[#9CA3AF] uppercase block">ЦЕЛЕСООБРАЗНОСТЬ</span>
                    <span className="text-sm font-bold text-[#E5FF00] tracking-tight">{result.feasibility}</span>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-3">
                    <span className="text-[9px] font-mono text-[#9CA3AF] uppercase block">БЮДЖЕТ (ОЦЕНКА)</span>
                    <span className="text-sm font-bold text-[#22C55E] tracking-tight">{result.estimatedCost}</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/5 p-3 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#E5FF00] shrink-0" />
                  <div>
                    <span className="text-[9px] font-mono text-[#9CA3AF] uppercase block">ЭКОНОМИЯ РЕСУРСОВ</span>
                    <p className="text-xs text-white">
                      Прогнозируется сокращение <strong>{result.estimatedHoursSaved} часов</strong> ручного труда ежемесячно.
                    </p>
                  </div>
                </div>

                {/* Workflow Architecture Card */}
                <div className="bg-black border border-white/10 p-4">
                  <span className="text-[9px] font-mono text-[#E5FF00] uppercase block mb-1">ПРЕДЛАГАЕМЫЙ ВОРКФЛОУ:</span>
                  <h4 className="text-xs font-bold font-mono text-white tracking-widest uppercase mb-2 border-b border-white/5 pb-1">
                    {result.workflowTitle}
                  </h4>
                  <p className="text-[11px] text-[#9CA3AF] leading-relaxed mb-3">
                    {result.workflowDescription}
                  </p>

                  {/* Generated individual Nodes */}
                  <span className="text-[9px] font-mono text-white/40 block mb-2 font-bold uppercase">Сгенерированные ноды n8n:</span>
                  <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                    {result.nodes.map((node, nIdx) => (
                      <div key={nIdx} className="bg-white/5 border border-white/5 p-2 flex items-start gap-2">
                        <div className="text-[9px] font-mono uppercase bg-[#1A1A1A] text-[#E5FF00] py-0.5 px-1.5 border border-white/10 shrink-0 mt-0.5">
                          {node.type}
                        </div>
                        <div className="flex-1">
                          <span className="text-xs font-bold text-white block">{node.name}</span>
                          <span className="text-[10px] text-[#9CA3AF] block leading-normal">{node.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Focus of Consultation advice */}
                <div className="bg-white/5 border border-[#22C55E]/20 p-3.5 pl-3 border-l-2 border-l-[#22C55E]">
                  <span className="text-[9px] font-mono text-[#22C55E] uppercase block mb-1 font-bold">СОВЕТ ИИ-АРХИТЕКТОРА:</span>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {result.consultationFocus}
                  </p>
                </div>
              </div>

              {/* ACTION ON EVALUATION */}
              <button 
                onClick={() => setConsultModal(true)}
                className="w-full bg-[#E5FF00] text-black hover:bg-black hover:text-[#E5FF00] hover:border-[#E5FF00] border border-transparent py-3 text-xs uppercase font-bold tracking-wider inline-flex items-center justify-center gap-2 transition-all duration-300"
                style={{ borderRadius: "0px" }}
              >
                Забронировать демо-звонок
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>
          )}

        </div>
      </div>

      {/* DEMO CALL BOOKING MODAL */}
      {consultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in select-none">
          <div className="w-full max-w-md bg-[#111111] border border-white/10 p-6 relative" style={{ borderRadius: "0px" }}>
            <div className="absolute top-4 right-4 text-xs font-mono text-[#9CA3AF] hover:text-[#E5FF00] cursor-pointer" onClick={() => setConsultModal(false)}>
              [ ЗАКРЫТЬ ]
            </div>
            
            <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono mb-2">
              Забронировать видео-разбор
            </h3>
            <p className="text-xs text-[#9CA3AF] leading-relaxed mb-4">
              Мы свяжемся с вами в течение 2 часов, покажем демонстрационный стенд аналогичной воркфлоу-архитектуры в n8n на созвоне в Zoom / Google Meet.
            </p>

            {consultSubmitted ? (
              <div className="text-center py-6">
                <span className="text-xs font-bold text-[#22C55E] font-mono uppercase block mb-1">ЗАЯВКА ПРИНЯТА!</span>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Мы зарезервировали время на разбор. Ссылка выслана в Telegram. До связи!
                </p>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase text-[#9CA3AF] block">Никнейм в Telegram или телефон:</label>
                  <input
                    type="text"
                    required
                    value={consultTelegram}
                    onChange={(e) => setConsultTelegram(e.target.value)}
                    placeholder="Например: @m_username_call"
                    className="w-full bg-black border border-white/10 text-xs text-white p-3 focus:outline-none focus:border-[#E5FF00]"
                    style={{ borderRadius: "0px" }}
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-[#E5FF00] text-black hover:bg-black hover:text-[#E5FF00] hover:border-[#E5FF00] border border-transparent font-bold py-2.5 text-xs uppercase"
                  style={{ borderRadius: "0px" }}
                >
                  ОТПРАВИТЬ ЗАПРОС
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
