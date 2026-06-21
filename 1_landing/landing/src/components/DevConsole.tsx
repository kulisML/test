import { useState, useEffect, useRef } from "react";
import { Terminal, FileCode, CheckCircle2, Play, AlertCircle, Cpu, Shield, Send } from "lucide-react";
import { motion } from "motion/react";

interface FileGuide {
  id: string;
  name: string;
  type: "shell" | "json" | "sql";
  size: string;
  command: string;
  explanation: string;
  logs: string[];
}

const fileGuides: FileGuide[] = [
  {
    id: "guide_claude_code",
    name: "guide_claude_code.sh",
    type: "shell",
    size: "1.2 KB",
    command: "npx @anthropic-ai/claude-code --autonomous --task 'telegram_crm_sync'",
    explanation: "Скрипт автономной сборки API-шлюза для Telegram и amoCRM. Claude Code генерирует безопасный маршрут, тестирует нагрузку и проверяет типы.",
    logs: [
      "ℹ Preparing agent workspace for project scope: telegram_crm_sync",
      "✔ Found local configuration file (tsconfig.json, package.json)",
      "⚡ Initializing Claude Code core session... [CONNECTED]",
      "🔧 Analyzing route file: /src/api/webhooks/telegram.ts",
      "⚠️ Warning: Detected missing error boundaries in original webhook handler",
      "✍ Updating file: /src/api/webhooks/telegram.ts (secured with try-catch & logging)",
      "✔ Linting completed: 0 errors / 0 warnings",
      "⚙ Injecting live environment variables safely on proxy middleware",
      "🔍 Executing mock HTTP payload delivery with Mocha/Chai...",
      "  ✓ POST /api/webhooks/telegram - Status: 200 OK (11ms)",
      "  ✓ Request validation - Status: PASS",
      "  ✓ Lead qualifying parser - Status: PASS",
      "🎉 Deployment Success: Automation API Gateway is online"
    ]
  },
  {
    id: "workflow_n8n_crm",
    name: "workflow_n8n_crm.json",
    type: "json",
    size: "2.8 KB",
    command: "cat production_workflows/n8n_crm_router.json | jq '.nodes[] | {name, type}'",
    explanation: "Конфигурация продакшн-сценария n8n. Осуществляет роутинг лидов, скоринг через ИИ за 2 секунды и сохранение истории в СУБД.",
    logs: [
      "{",
      "  \"name\": \"Telegram Webhook Trigger\",",
      "  \"type\": \"n8n-nodes-base.webhook\",",
      "  \"role\": \"Слушает новые входящие сессии от Telegram-клиентов\"",
      "},",
      "{",
      "  \"name\": \"Consent Filter (FZ-152)\",",
      "  \"type\": \"n8n-nodes-base.if\",",
      "  \"role\": \"Фильтрует контакты без явного согласия на обработку данных\"",
      "},",
      "{",
      "  \"name\": \"Gemini Classifier 3.5\",",
      "  \"type\": \"n8n-nodes-base.googleGemini\",",
      "  \"role\": \"Категоризирует сферу бизнеса клиента и считает уровень готовности к сделке\"",
      "},",
      "{",
      "  \"name\": \"amoCRM Creator\",",
      "  \"type\": \"n8n-nodes-base.amocrm\",",
      "  \"role\": \"Мгновенно создает карточку контакта, сделку и вешает задачу на менеджера\"",
      "}"
    ]
  },
  {
    id: "database_schema",
    name: "rag_vector_schema.sql",
    type: "sql",
    size: "820 B",
    command: "psql $DATABASE_URL -f schema.sql",
    explanation: "Схема PostgreSQL с расширением pgvector для хранения внутренних регламентов, ценников и NDA контрактов в зашифрованных векторах.",
    logs: [
      "CREATE EXTENSION IF NOT EXISTS vector;",
      "CREATE TABLE IF NOT EXISTS company_documents (",
      "  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),",
      "  document_name text NOT NULL,",
      "  raw_content text NOT NULL,",
      "  created_at timestamp DEFAULT now()",
      ");",
      "CREATE TABLE IF NOT EXISTS document_embeddings (",
      "  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),",
      "  document_id uuid REFERENCES company_documents(id) ON DELETE CASCADE,",
      "  chunk_index int NOT NULL,",
      "  vector_embedding vector(1536) NOT NULL",
      ");",
      "CREATE INDEX ON document_embeddings USING hnsw (vector_embedding vector_cosine_ops);",
      "💬 STATUS: Vector Search index trained. Distance lookup resolution < 5ms."
    ]
  }
];

export default function DevConsole() {
  const [selectedFile, setSelectedFile] = useState<FileGuide>(fileGuides[0]);
  const [typedLogs, setTypedLogs] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  // Typewriter effect for terminal simulation when file triggers
  useEffect(() => {
    setIsTyping(true);
    setTypedLogs([]);
    let currentLine = 0;
    
    // Type out the command line first
    const interval = setInterval(() => {
      if (currentLine < selectedFile.logs.length) {
        setTypedLogs((prev) => [...prev, selectedFile.logs[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [selectedFile]);

  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [typedLogs]);

  return (
    <div id="dev-workspace" className="relative z-10 py-16 border-t border-white/5">
      {/* HEADER */}
      <div className="mb-12 text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-[#E5FF00] font-mono bg-[#E5FF00]/10 px-2.5 py-1 border border-[#E5FF00]/30 select-none">
          ТЕХНОЛОГИЧЕСКИЙ СТЕК И ЭКСПЕРТИЗА
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Почему нам доверяют автоматизацию?
        </h2>
        <p className="mt-4 max-w-3xl text-sm text-[#9CA3AF] leading-relaxed">
          Мы не устанавливаем готовые шаблоны. Наша экспертиза строится на глубоком проектировании кода, регулярных стресс-тестах API воркфлоу и кастомных скриптах на базе ИИ-агентов. Оцените реальный процесс сборки.
        </p>
      </div>

      {/* INDUSTRIAL IDE WORKSPACE (Grid Layout Bounded) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        
        {/* LEFT COLUMN: FILE EXPLORER (4 cols) */}
        <div className="lg:col-span-4 flex flex-col bento-glass p-5 select-none" style={{ borderRadius: "0px" }}>
          <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5FF00] block animate-pulse"></span>
              Workspace Explorer
            </span>
            <span className="text-[10px] font-mono text-[#9CA3AF]">v3.1.2</span>
          </div>

          <p className="mb-4 text-xs text-[#9CA3AF] leading-relaxed">
            Выберите файл инструкций ниже, чтобы запустить симуляцию выполнения кода в терминале справа:
          </p>

          <div className="space-y-2.5">
            {fileGuides.map((file) => {
              const isSelected = file.id === selectedFile.id;
              return (
                <button
                  key={file.id}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full flex items-center justify-between p-3.5 border transition-all duration-200 text-left ${
                    isSelected
                      ? "bg-white/5 border-[#E5FF00] text-[#E5FF00]"
                      : "bg-[#1A1A1A] border-white/5 text-[#9CA3AF] hover:border-white/20 hover:text-white"
                  }`}
                  style={{ borderRadius: "0px" }}
                >
                  <div className="flex items-center gap-2.5">
                    <FileCode className={`h-4 w-4 shrink-0 ${isSelected ? "text-[#E5FF00]" : "text-[#9CA3AF]"}`} />
                    <span className="font-mono text-xs font-medium tracking-tight">{file.name}</span>
                  </div>
                  <span className="font-mono text-[9px] text-[#9CA3AF]/60 uppercase bg-white/5 px-1.5 py-0.5 border border-white/5">
                    {file.size}
                  </span>
                </button>
              );
            })}
          </div>

          {/* METRIC MINI PANEL AT BOTTOM */}
          <div className="mt-6 border-t border-white/5 pt-4 space-y-3">
            <span className="text-xs font-mono uppercase text-[#FFFFFF]/60 block">Статус IDE окружения:</span>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/5 p-2.5 border border-white/5 flex flex-col justify-between">
                <span className="text-[10px] font-mono text-[#9CA3AF]">LINT COMPILER</span>
                <span className="text-xs font-bold text-[#22C55E] font-mono">STABLE (100%)</span>
              </div>
              <div className="bg-white/5 p-2.5 border border-white/5 flex flex-col justify-between">
                <span className="text-[10px] font-mono text-[#9CA3AF]">RAG RETRIEVAL</span>
                <span className="text-xs font-bold text-[#22C55E] font-mono">&lt; 5ms</span>
              </div>
            </div>
            <div className="bg-white/5 p-3 border border-white/5 flex items-center gap-3 text-xs text-[#9CA3AF]">
              <Cpu className="h-4 w-4 text-[#E5FF00]" />
              <span>Оптимизация под Claude Code автономные сессии кода</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SIMULATED TERMINAL VIEW (8 cols) */}
        <div className="lg:col-span-8 flex flex-col bento-glass overflow-hidden" style={{ borderRadius: "0px" }}>
          {/* Terminal Tabs Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2.5 select-none">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-[#E5FF00]" />
              <span className="font-mono text-xs text-white">bash ~ terminal_diagnostics_view</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-red-500/50"></div>
              <div className="h-2 w-2 rounded-full bg-yellow-500/50"></div>
              <div className="h-2 w-2 rounded-full bg-green-500/50"></div>
            </div>
          </div>

          {/* Explanation panel before log */}
          <div className="bg-[#1A1A1A] p-4 border-b border-white/5">
            <span className="text-[10px] uppercase text-[#9CA3AF] font-mono block mb-1">Фокус лога:</span>
            <p className="text-xs text-white leading-relaxed">
              {selectedFile.explanation}
            </p>
          </div>

          {/* Log Window */}
          <div ref={terminalContainerRef} className="flex-1 overflow-y-auto bg-black p-5 font-mono text-xs leading-relaxed text-[#9CA3AF]" style={{ height: "320px" }}>
            <div className="mb-4 text-[#E5FF00] shrink-0 text-xs flex items-center gap-1">
              <span>$</span>
              <span className="text-white font-bold">{selectedFile.command}</span>
              {isTyping && <span className="animate-pulse">_</span>}
            </div>

            <div className="space-y-2">
              {typedLogs.map((log, lIdx) => {
                let colorClass = "text-[#9CA3AF]";
                if (log && (log.includes("✓") || log.includes("✔") || log.includes("success") || log.includes("Success"))) {
                  colorClass = "text-[#22C55E]";
                } else if (log && (log.includes("⚠️") || log.includes("Warning"))) {
                  colorClass = "text-yellow-400";
                } else if (log && (log.includes("CONNECTED") || log.includes("STATUS:"))) {
                  colorClass = "text-[#E5FF00]";
                }
                
                return (
                  <div key={lIdx} className={`whitespace-pre-wrap transition-opacity duration-300 ${colorClass}`}>
                    {log}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Trigger overlay bar */}
          <div className="border-t border-white/10 p-3 bg-white/5 flex items-center justify-between select-none">
            <span className="text-[10px] font-mono text-[#9CA3AF]">
              Status: {isTyping ? "PROCESSING LOG DUMP..." : "COMPILE COMPLETED"}
            </span>
            <button
              onClick={() => {
                setTypedLogs([]);
                setIsTyping(true);
                setTimeout(() => {
                  setTypedLogs([...selectedFile.logs]);
                  setIsTyping(false);
                }, 200);
              }}
              className="flex items-center gap-1.5 bg-[#E5FF00] px-3 py-1 font-mono text-[10px] font-bold text-black border border-transparent hover:bg-black hover:text-[#E5FF00] hover:border-[#E5FF00] transition-all duration-200"
              style={{ borderRadius: "0px" }}
            >
              <Play className="h-3 w-3 fill-current shrink-0" />
              RERUN LOGS
            </button>
          </div>
        </div>
      </div>

      {/* VLADIMIR EXPERT QUOTE SECTION */}
      <div className="mt-12">
        <div className="relative border-l-2 border-[#E5FF00] bg-white/5 p-6 md:p-8">
          <p className="font-sans text-lg italic text-white font-normal leading-relaxed">
            «Я кожу каждый день. Моя цель — создавать лаконичный код, который выполняет свою задачу с минимальными затратами ресурсов. Лучший код — это код, который не пришлось писать».
          </p>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-[#E5FF00]/10 flex items-center justify-center border border-[#E5FF00]/30 text-[#E5FF00] text-xs font-mono font-bold">
                ВМ
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">Владимир Мельников</span>
                <span className="text-[11px] text-[#9CA3AF] font-mono leading-none mt-0.5">Ведущий ИИ-Архитектор, CTO</span>
              </div>
            </div>
            <span className="hidden md:inline text-[10px] font-mono tracking-wider bg-[#E5FF00] text-black font-bold uppercase py-0.5 px-2">
              CODE EXCELLENCE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
