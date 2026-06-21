# Новая Продающая Посадочная Страница AI-Агентства

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Создать продающий, высококонверсионный B2B лендинг на основе прагматичного подхода Владимира Карпухина к автоматизации бизнес-процессов.

**Architecture:** Одностраничное веб-приложение (HTML, CSS, JS) с темной премиальной темой, реактивными световыми сферами и динамической визуализацией хаотичной сети ИИ-агентов.

**Tech Stack:** HTML5, CSS3 Custom Properties, Vanilla JS (для анимации сфер и графа), Google Fonts (Plus Jakarta Sans, Outfit, Caveat).

## Global Constraints
- Не использовать длинные тире (—) или средние тире (–) в тексте. Использовать исключительно дефис с пробелами (` - `).
- Основной акцентный цвет - Неоновый Циан (`#00f0ff`), вспомогательный - Фиолетовый (`#8b5cf6`).
- Высота навигационной панели (Header) на десктопе не должна превышать 80px.
- Главный экран (Hero) должен полностью помещаться в первый экран (высота `min-h-[100dvh]` или `100vh`).
- Кнопки призыва к действию (CTA) должны быть на одной строке на десктопе, без переносов текста.
- Использовать не более 1 надзаголовка (eyebrow) на каждые 3 секции страницы.

---

### Task 1: Подготовка CSS-системы стилей

**Files:**
- Create: `1_landing/style.css`

- [ ] **Step 1: Создать файл CSS со стилями, переменными и анимациями**
  Записать следующий код в `1_landing/style.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Caveat:wght@700&display=swap');

:root {
  --bg-dark: #07070a;
  --bg-card: rgba(15, 15, 22, 0.65);
  --bg-card-hover: rgba(22, 22, 33, 0.85);
  
  --primary: #8b5cf6;
  --primary-glow: rgba(139, 92, 246, 0.4);
  
  --secondary: #00f0ff;
  --secondary-glow: rgba(0, 240, 255, 0.4);
  
  --accent: #ffb800;
  
  --text-primary: #ffffff;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  
  --border-color: rgba(255, 255, 255, 0.08);
  
  --font-display: 'Outfit', sans-serif;
  --font-sans: 'Plus Jakarta Sans', sans-serif;
  --font-handwritten: 'Caveat', cursive;
  
  --transition-smooth: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg-dark);
  color: var(--text-primary);
  font-family: var(--font-sans);
  line-height: 1.6;
  overflow-x: hidden;
  position: relative;
}

body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.01) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.01) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: -1;
}

.ambient-blob-1 {
  position: absolute;
  top: -10%;
  left: -10%;
  width: 50vw;
  height: 50vw;
  background: radial-gradient(circle, var(--primary-glow) 0%, transparent 70%);
  filter: blur(100px);
  pointer-events: none;
  z-index: -2;
}

.ambient-blob-2 {
  position: absolute;
  top: 40%;
  right: -10%;
  width: 45vw;
  height: 45vw;
  background: radial-gradient(circle, var(--secondary-glow) 0%, transparent 70%);
  filter: blur(100px);
  pointer-events: none;
  z-index: -2;
}

header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 72px;
  padding: 0 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 100;
  background: rgba(7, 7, 10, 0.75);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-color);
}

.logo {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #fff 0%, var(--secondary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo span {
  color: var(--primary);
  -webkit-text-fill-color: initial;
}

nav {
  display: flex;
  gap: 2.5rem;
  align-items: center;
}

nav a {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: var(--transition-smooth);
}

nav a:hover {
  color: var(--secondary);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.7rem 1.6rem;
  border-radius: 8px;
  font-family: var(--font-display);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  transition: var(--transition-smooth);
}

.btn:active {
  transform: scale(0.97);
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary) 0%, #a78bfa 100%);
  color: #fff;
  border: none;
  box-shadow: 0 4px 20px var(--primary-glow);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px var(--primary-glow);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.04);
  color: #fff;
  border: 1px solid var(--border-color);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.08);
}

.btn-glow {
  background: transparent;
  color: var(--secondary);
  border: 1px solid var(--secondary);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.1);
}

.btn-glow:hover {
  background: var(--secondary);
  color: #000;
  box-shadow: 0 0 25px var(--secondary-glow);
}

section {
  padding: 6rem 8%;
  max-width: 1400px;
  margin: 0 auto;
}

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  justify-content: center;
  min-height: 100vh;
  min-height: 100dvh;
  padding-top: 72px;
}

.eyebrow {
  font-family: var(--font-sans);
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: var(--primary);
  margin-bottom: 1rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.hero h1 {
  font-family: var(--font-display);
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -1.5px;
  margin-bottom: 1.2rem;
  max-width: 900px;
}

.hero h1 span.gradient {
  background: linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero p {
  color: var(--text-secondary);
  font-size: 1.15rem;
  max-width: 65ch;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3.5rem;
}

.section-header h2 {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: -0.8px;
  margin-bottom: 0.8rem;
}

.section-header p {
  color: var(--text-secondary);
  max-width: 550px;
  margin: 0 auto;
}

.philosophy-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
}

.phil-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 2.2rem;
  position: relative;
  overflow: hidden;
  transition: var(--transition-smooth);
}

.phil-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
}

.phil-card.auto::before { background: #10b981; }
.phil-card.agent::before { background: #ef4444; }

.phil-card.auto:hover {
  border-color: rgba(16, 185, 129, 0.2);
}

.phil-card.agent:hover {
  border-color: rgba(239, 68, 68, 0.2);
}

.card-tag {
  display: inline-flex;
  padding: 0.3rem 0.8rem;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 1.2rem;
}

.phil-card.auto .card-tag { background: rgba(16, 185, 129, 0.1); color: #34d399; }
.phil-card.agent .card-tag { background: rgba(239, 68, 68, 0.1); color: #f87171; }

.phil-card h3 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
}

.flow-diagram {
  margin: 1.8rem 0;
  background: rgba(0,0,0,0.3);
  border-radius: 12px;
  padding: 1.2rem;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid rgba(255,255,255,0.02);
}

.linear-step {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  width: 100%;
  max-width: 300px;
  margin: 3px 0;
}

.linear-step span.num {
  background: #10b981;
  color: #fff;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 700;
}

.arrow {
  color: #10b981;
  font-size: 0.9rem;
}

.chaotic-container {
  position: relative;
  width: 100%;
  height: 140px;
}

.node {
  position: absolute;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.25);
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
  color: #f87171;
  z-index: 2;
  transition: transform 0.1s linear;
}

.n1 { top: 10%; left: 15%; }
.n2 { top: 15%; right: 15%; }
.n3 { bottom: 15%; left: 25%; }
.n4 { bottom: 10%; right: 20%; }
.n5 { top: 45%; left: 55%; }

.phil-card ul {
  list-style: none;
}

.phil-card ul li {
  position: relative;
  padding-left: 1.4rem;
  margin-bottom: 0.6rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.phil-card.auto ul li::before {
  content: '✓';
  color: #10b981;
  position: absolute;
  left: 0;
  font-weight: bold;
}

.phil-card.agent ul li::before {
  content: '✗';
  color: #ef4444;
  position: absolute;
  left: 0;
  font-weight: bold;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.service-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 2.2rem 1.8rem;
  transition: var(--transition-smooth);
}

.service-card:hover {
  transform: translateY(-4px);
  border-color: var(--primary);
  box-shadow: 0 8px 25px var(--primary-glow);
}

.service-icon {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: rgba(139, 92, 246, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.3rem;
  margin-bottom: 1.2rem;
  border: 1px solid rgba(139, 92, 246, 0.15);
}

.service-card:nth-child(2) .service-icon {
  background: rgba(0, 240, 255, 0.08);
  color: var(--secondary);
  border-color: rgba(0, 240, 255, 0.15);
}

.service-card:nth-child(3) .service-icon {
  background: rgba(255, 184, 0, 0.08);
  color: var(--accent);
  border-color: rgba(255, 184, 0, 0.15);
}

.service-card h3 {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
}

.service-card p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 1.2rem;
}

.service-features {
  list-style: none;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.service-features li {
  margin-bottom: 0.4rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.service-features li::before {
  content: '';
  width: 4px;
  height: 4px;
  background-color: var(--text-muted);
  border-radius: 50%;
}

.course-section {
  display: flex;
  justify-content: center;
  align-items: center;
}

.handwritten-board {
  background-color: #fcfbf7;
  color: #1e1e24;
  border: 3px solid #1d4ed8;
  border-radius: 8px;
  padding: 2.5rem;
  max-width: 700px;
  box-shadow: 6px 6px 0px rgba(29, 78, 216, 0.15);
  transform: rotate(-0.5deg);
  position: relative;
}

.handwritten-board::after {
  content: '⚡';
  position: absolute;
  top: -12px;
  right: 18px;
  font-size: 1.8rem;
}

.handwritten-board h2 {
  font-family: var(--font-handwritten);
  font-size: 2.6rem;
  color: #1d4ed8;
  margin-bottom: 1.2rem;
  line-height: 1;
}

.handwritten-board p {
  font-size: 1.05rem;
  margin-bottom: 1.2rem;
  font-weight: 500;
}

.course-meta {
  border: 2px dashed #1d4ed8;
  padding: 0.8rem 1.2rem;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  background-color: rgba(29, 78, 216, 0.02);
}

.course-meta ul {
  list-style: none;
}

.course-meta ul li {
  margin-bottom: 0.4rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}

.handwritten-btn {
  display: inline-block;
  background: #1d4ed8;
  color: #fff;
  border: none;
  font-family: var(--font-display);
  font-weight: 700;
  padding: 0.7rem 1.8rem;
  border-radius: 6px;
  text-decoration: none;
  box-shadow: 0 4px 10px rgba(29, 78, 216, 0.25);
  transition: var(--transition-smooth);
}

.handwritten-btn:hover {
  transform: scale(1.02) rotate(0.5deg);
  background: #1e40af;
}

.cta-footer {
  text-align: center;
  padding: 6rem 5% 5rem 5%;
}

.cta-box {
  background: linear-gradient(180deg, rgba(139, 92, 246, 0.03) 0%, rgba(0, 240, 255, 0.03) 100%);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 4rem 2rem;
  max-width: 850px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
}

.cta-box h2 {
  font-family: var(--font-display);
  font-size: 2.6rem;
  font-weight: 800;
  margin-bottom: 1.2rem;
}

.cta-box p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  max-width: 550px;
  margin: 0 auto 2rem auto;
}

.footer-bottom {
  margin-top: 5rem;
  color: var(--text-muted);
  font-size: 0.8rem;
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  padding-top: 1.5rem;
}

@media (max-width: 1024px) {
  .services-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .hero h1 { font-size: 2.5rem; }
  .philosophy-grid { grid-template-columns: 1fr; }
  .services-grid { grid-template-columns: 1fr; }
  nav { display: none; }
  .cta-box { padding: 2.5rem 1.2rem; }
  .cta-box h2 { font-size: 2rem; }
}
```

- [ ] **Step 2: Verify CSS builds and doesn't trigger compile errors**
  Run: `grep -q "@import" 1_landing/style.css`
  Expected: Success exit code 0

---

### Task 2: Создание HTML-каркаса страницы

**Files:**
- Create: `1_landing/index.html`

- [ ] **Step 1: Создать HTML5 структуру с SEO и продающей разметкой**
  Записать следующий код в `1_landing/index.html`:
```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Агентство AI-Автоматизации | Владимир Карпухин</title>
  <meta name="description" content="Разработка предсказуемых и эффективных решений автоматизации бизнес-процессов на базе искусственного интеллекта и n8n. Без хайпа вокруг AI-агентов.">
  <meta name="keywords" content="ИИ автоматизация, n8n, Claude Code, Telegram боты, искусственный интеллект для бизнеса, Владимир Карпухин">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <div class="ambient-blob-1"></div>
  <div class="ambient-blob-2"></div>

  <header>
    <a href="#" class="logo" id="site-logo">Володя <span>| AI</span></a>
    <nav aria-label="Основная навигация">
      <a href="#philosophy">Философия</a>
      <a href="#services">Услуги</a>
      <a href="#course">Обучение</a>
    </nav>
    <a href="https://t.me/vladimir_qualification_bot" target="_blank" class="btn btn-glow" id="header-cta-btn">Запустить бота</a>
  </header>

  <section class="hero" id="hero-section">
    <div class="eyebrow">⚙️ Прагматичная автоматизация вместо хайпа</div>
    <h1>Строим <span class="gradient">надежные процессы</span> на базе ИИ без воздушных замков</h1>
    <p>Создаем предсказуемые воркфлоу, ботов и интеграции, которые решают реальные боли вашего бизнеса. Никакого хаотичного поведения - только стабильная логика.</p>
    <div class="hero-actions">
      <a href="#services" class="btn btn-secondary" id="hero-secondary-btn">Услуги</a>
      <a href="https://t.me/vladimir_qualification_bot" target="_blank" class="btn btn-primary" id="hero-primary-btn">Заполнить анкету</a>
    </div>
  </section>

  <section class="philosophy" id="philosophy">
    <div class="section-header">
      <h2>Автоматизация vs AI-Агенты</h2>
      <p>Почему для решения бизнес-задач мы выбираем строго структурированные и предсказуемые линейные процессы.</p>
    </div>
    
    <div class="philosophy-grid">
      <div class="phil-card auto">
        <div class="card-tag">Линейная Автоматизация</div>
        <h3>Предсказуемый процесс</h3>
        <p>Конкретный пошаговый алгоритм, где каждый этап контролируется. Никакой неопределенности.</p>
        <div class="flow-diagram">
          <div class="linear-step"><span class="num">1</span> Генерация тайм-кодов</div>
          <div class="arrow">↓</div>
          <div class="linear-step"><span class="num">2</span> Создание описания</div>
          <div class="arrow">↓</div>
          <div class="linear-step"><span class="num">3</span> Генерация тегов</div>
        </div>
        <ul>
          <li>100% предсказуемый результат работы.</li>
          <li>Легко отлаживать и масштабировать.</li>
          <li>Экономия токенов и времени выполнения.</li>
          <li>Идеально для контент-цепочек и рутины.</li>
        </ul>
      </div>

      <div class="phil-card agent">
        <div class="card-tag">Хаотичные AI-Агенты</div>
        <h3>Сложная паутина циклов</h3>
        <p>Система, в которой агент сам решает, как действовать, совершая десятки холостых циклов размышлений.</p>
        <div class="flow-diagram">
          <div class="chaotic-container">
            <div class="node n1">Тайм-коды</div>
            <div class="node n2">Теги</div>
            <div class="node n3">Обложка</div>
            <div class="node n4">Название</div>
            <div class="node n5">Описание</div>
          </div>
        </div>
        <ul>
          <li>Непредсказуемое поведение и галлюцинации.</li>
          <li>Сложно контролировать рамки выполнения.</li>
          <li>Огромный расход API-токенов впустую.</li>
          <li>Избыточная сложность там, где нужен скрипт.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="services" id="services">
    <div class="section-header">
      <h2>Наши компетенции</h2>
      <p>Инструменты и решения, которые мы внедряем для автоматизации вашей ежедневной работы.</p>
    </div>
    
    <div class="services-grid">
      <div class="service-card">
        <div class="service-icon">🤖</div>
        <h3>Telegram-боты</h3>
        <p>Умные боты для квалификации входящего трафика, авто-ответов клиентам, синхронизации с вашей базой данных и CRM-системой.</p>
        <ul class="service-features">
          <li>Сценарии квалификации (FSM)</li>
          <li>Сбор контактов с GDPR экраном</li>
          <li>Мгновенные уведомления админу</li>
        </ul>
      </div>
      <div class="service-card">
        <div class="service-icon">🔗</div>
        <h3>Связки & Интеграции</h3>
        <p>Объединяем почту, мессенджеры, таблицы, Notion и ИИ-модели в единые цепочки на базе n8n или пользовательского кода Python.</p>
        <ul class="service-features">
          <li>Настройка сценариев в n8n</li>
          <li>Автоматизация публикаций контента</li>
          <li>Синхронизация данных без рутины</li>
        </ul>
      </div>
      <div class="service-card">
        <div class="service-icon">🧠</div>
        <h3>RAG & Базы знаний</h3>
        <p>Подключение ваших внутренних регламентов, договоров и политик к LLM моделям (Claude, GPT) для предоставления точных ответов.</p>
        <ul class="service-features">
          <li>Векторный поиск по документам</li>
          <li>Защита конфиденциальных данных</li>
          <li>Ответы по регламенту клиники</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="course-section" id="course">
    <div class="handwritten-board">
      <h2>Открыт набор на курс по AI-автоматизации!</h2>
      <p>Хватит просто читать новости - пора собирать рабочие воркфлоу своими руками. Научим разрабатывать предсказуемые автоматизации, писать код с Claude Code и автоматизировать рутину.</p>
      <div class="course-meta">
        <ul>
          <li>🔥 10 из 20 мест уже купили!</li>
          <li>📅 Старт курса - 10 июня</li>
          <li>⌛ Длительность обучения - 6 недель</li>
          <li>📖 Формат: видео-уроки + групповые созвоны + домашка + закрытый чат</li>
        </ul>
      </div>
      <a href="https://t.me/vladimir_qualification_bot" target="_blank" class="handwritten-btn" id="course-cta-btn">Занять место через бота</a>
    </div>
  </section>

  <section class="cta-footer">
    <div class="cta-box">
      <h2>Готовы автоматизировать рутину?</h2>
      <p>Запустите нашего интерактивного Telegram-бота, заполните небольшую анкету о вашем бизнесе, и мы подготовим для вас персональное предложение.</p>
      <a href="https://t.me/vladimir_qualification_bot" target="_blank" class="btn btn-primary" id="footer-cta-btn" style="padding: 1rem 3rem; font-size: 1.1rem;">Заполнить анкету в Telegram</a>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Владимир Карпухин. Все права защищены. Разработка ИИ-автоматизаций.</p>
    </div>
  </section>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 2: Проверить корректность структуры HTML**
  Run: `grep -q "style.css" 1_landing/index.html`
  Expected: Success exit code 0

---

### Task 3: Разработка JavaScript микро-анимаций

**Files:**
- Create: `1_landing/script.js`

- [ ] **Step 1: Создать скрипт для перемещения сфер и анимации хаотичных связей ИИ-агентов**
  Записать следующий код в `1_landing/script.js`:
```javascript
document.addEventListener('DOMContentLoaded', () => {
  const blob1 = document.querySelector('.ambient-blob-1');
  const blob2 = document.querySelector('.ambient-blob-2');

  window.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const x = clientX - window.innerWidth / 2;
    const y = clientY - window.innerHeight / 2;

    if (blob1) {
      blob1.style.transform = `translate(${x * 0.04}px, ${y * 0.04}px)`;
    }
    if (blob2) {
      blob2.style.transform = `translate(${x * -0.02}px, ${y * -0.02}px)`;
    }
  });

  const container = document.querySelector('.chaotic-container');
  if (container) {
    const nodes = document.querySelectorAll('.node');
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none';
    svg.style.zIndex = '1';
    container.appendChild(svg);

    const lines = [];
    const connectionCount = 7;

    for (let i = 0; i < connectionCount; i++) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('stroke', 'rgba(239, 68, 68, 0.15)');
      line.setAttribute('stroke-width', '1.2');
      line.setAttribute('stroke-dasharray', '3, 3');
      svg.appendChild(line);
      lines.push(line);
    }

    function animate() {
      const nodePositions = Array.from(nodes).map((node, index) => {
        const driftX = Math.sin(Date.now() * 0.0025 + index * 12) * 6;
        const driftY = Math.cos(Date.now() * 0.0018 + index * 7) * 6;
        node.style.transform = `translate(${driftX}px, ${driftY}px)`;
        
        return {
          x: node.offsetLeft + node.offsetWidth / 2 + driftX,
          y: node.offsetTop + node.offsetHeight / 2 + driftY
        };
      });

      lines.forEach((line, idx) => {
        const from = nodePositions[idx % nodePositions.length];
        const to = nodePositions[(idx + 3) % nodePositions.length];

        if (from && to) {
          line.setAttribute('x1', from.x);
          line.setAttribute('y1', from.y);
          line.setAttribute('x2', to.x);
          line.setAttribute('y2', to.y);
          
          const pulse = Math.abs(Math.sin(Date.now() * 0.002 + idx));
          line.setAttribute('stroke', `rgba(239, 68, 68, ${0.08 + pulse * 0.2})`);
        }
      });

      requestAnimationFrame(animate);
    }

    animate();
  }
});
```

- [ ] **Step 2: Verify Javascript syntactical correctness**
  Run: `node -c 1_landing/script.js`
  Expected: Success exit code 0
