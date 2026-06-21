import { Bot, Network, ShieldAlert, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

interface PillarItem {
  id: number;
  title: string;
  tag: string;
  description: string;
  result: string;
  benefits: string[];
  icon: any;
}

const pillars: PillarItem[] = [
  {
    id: 1,
    title: "Интеллектуальные Telegram-боты",
    tag: "Квалификация & Лидогенерация",
    description: "Принимает входящий B2B-трафик, бережно берет согласие на обработку персональных данных, задает квалифицирующие вопросы по цепочке и мгновенно отправляет готовую аналитическую анкету в чат собственнику или РОПу.",
    result: "Отдел продаж получает «горячих» квалифицированных лидов вместо холодного спама.",
    benefits: [
      "Интеграция согласий по ФЗ-152",
      "Умный скоринг намерений за 2 сек",
      "Бесшовная передача контактов"
    ],
    icon: Bot
  },
  {
    id: 2,
    title: "Автоматизация контента и воркфлоу",
    tag: "n8n + Custom Python",
    description: "Связывает ваши социальные сети, мессенджеры, базы данных (Notion, Google Sheets), CRM-системы (amoCRM, Bitrix24) и ИИ-ассистентов для автоматического создания, глубокого форматирования и регулярной публикации постов, отчетов и рассылок.",
    result: "Экономия десятков часов ручного рутинного копипаста еженедельно.",
    benefits: [
      "Парсинг источников в один клик",
      "Рерайт тональности под брендбук",
      "Автогенерация B2B-аналитики"
    ],
    icon: Network
  },
  {
    id: 3,
    title: "Безопасные базы знаний",
    tag: "Локальные RAG-системы",
    description: "Регламентированно загружаем ваши внутренние юридические документы, регламенты клиники / офиса, договора и NDA в защищенную изолированную векторную базу данных. ИИ отвечает сотрудникам и клиентам строго в рамках этих документов.",
    result: "Юридически чистые, точные и регламентированные ответы 24/7 без фантазий ИИ.",
    benefits: [
      "Защита от галлюцинаций модели (0% отсебятины)",
      "Изолированный корпоративный контур",
      "Мгновенный поиск по тысячам страниц PDF"
    ],
    icon: ShieldAlert
  }
];

export default function FeatureMatrix() {
  return (
    <div id="features" className="relative z-10 py-16">
      {/* SECTION HEADER */}
      <div className="mb-12 text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-[#E5FF00] font-mono bg-[#E5FF00]/10 px-2.5 py-1 border border-[#E5FF00]/30 select-none">
          СПЕЦИФИКАЦИЯ РЕШЕНИЙ
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Столпы автоматизации бизнес-процессов
        </h2>
        <p className="mt-4 max-w-3xl text-sm text-[#9CA3AF] leading-relaxed">
          Проектируем отказоустойчивые системы, которые исключают человеческий фактор из рутинных операций. Каждый модуль собирается на жестких компонентах без лишнего кода.
        </p>
      </div>

      {/* MATRIX GRID */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {pillars.map((pillar, idx) => {
          const IconComponent = pillar.icon;
          return (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="group relative flex flex-col justify-between bento-glass bento-glow-border p-8 select-none transition-all duration-300"
              style={{ borderRadius: "0px" }}
              id={`pillar-card-${pillar.id}`}
            >
              {/* Top Accent Decoration for hover */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#E5FF00] transition-all duration-300 group-hover:w-full" />
              
              <div>
                {/* ICON & TITLE SECTION */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-white/10 bg-white/5 text-[#E5FF00] group-hover:bg-[#E5FF00] group-hover:text-black transition-colors duration-300">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider text-[#9CA3AF] uppercase bg-white/5 px-2 py-0.5 border border-white/5">
                    MOD_{pillar.id}
                  </span>
                </div>

                <div className="mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] font-mono block mb-1">
                    {pillar.tag}
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#E5FF00] transition-colors duration-200">
                    {pillar.title}
                  </h3>
                </div>

                {/* DESCRIPTION */}
                <div className="mt-4 space-y-4">
                  <div className="text-sm text-[#9CA3AF] leading-relaxed border-l border-white/10 pl-3">
                    <span className="text-xs uppercase text-white/40 block font-mono mb-1">Что делает:</span>
                    {pillar.description}
                  </div>

                  {/* BENEFIT CHECKMARKS */}
                  <ul className="space-y-1.5 pt-2">
                    {pillar.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E5FF00]/60 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* RESULT SECTION - HIGHLIGHTED IN GREEN */}
              <div className="mt-8 border-t border-white/10 pt-4">
                <span className="text-xs uppercase text-white/40 block font-mono mb-1">Минимальный результат:</span>
                <p className="text-sm font-semibold text-[#22C55E] tracking-tight leading-relaxed">
                  ✓ {pillar.result}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
