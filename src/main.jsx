import React from "react"
import { createRoot } from "react-dom/client"
import Aurora from "./components/Aurora"
import "./styles.css"

const projects = [
  ["Запуск бренда", "32 ассета", "готово"],
  ["Рекламная кампания", "18 вариантов", "ревью"],
  ["Тексты лендинга", "7 экранов", "черновик"],
]

const workspaceCards = [
  ["Проекты", "Задачи, материалы и статусы собраны в одном workspace, без хаоса в переписках."],
  ["Генерации", "Запросы, варианты и история работы остаются рядом с проектом, к которому относятся."],
  ["Ревью", "Команда может быстро понять, что готово, что ждёт правок и что можно отдавать дальше."],
  ["Расходы", "Лимиты, usage и бюджет вынесены в интерфейс, чтобы продукт выглядел готовым к коммерческой работе."],
]

function App() {
  return (
    <main className="page-shell">
      <div className="aurora-background" aria-hidden="true">
        <Aurora colorStops={["#7cff67", "#B497CF", "#5227FF"]} blend={0.5} amplitude={1.0} speed={1} />
      </div>
      <div className="noise-layer" />

      <nav className="navbar">
        <a href="#top" className="brand">
          ORBIT<span>AI STUDIO</span>
        </a>
        <div className="nav-links">
          <a href="#workspace">Workspace</a>
          <a href="#billing">Billing</a>
          <a href="#value">Структура</a>
        </div>
        <a href="http://localhost:5174/Flare-Studio/" className="back-link">
          Портфолио
        </a>
      </nav>

      <section id="top" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">SaaS workspace / AI product case</p>
          <h1>Рабочее пространство для AI-контента и командных проектов.</h1>
          <p className="lead">
            Продуктовый интерфейс для бизнеса: проекты, генерации, статусы,
            командное ревью, расходы и понятный путь от идеи до готового материала.
          </p>
          <div className="hero-actions">
            <a href="#workspace" className="button button-primary">Открыть workspace</a>
            <a href="#value" className="button button-secondary">Как устроено</a>
          </div>
        </div>

        <div className="workspace-card">
          <div className="workspace-topbar">
            <div>
              <span>Рабочая панель</span>
              <strong>Контент-спринт</strong>
            </div>
            <b>82%</b>
          </div>
          <div className="prompt-box">
            <small>Сценарий генерации</small>
            <p>Подготовить визуалы для запуска премиального продукта</p>
          </div>
          <div className="orbit-grid">
            {projects.map(([title, meta, status]) => (
              <article key={title}>
                <span>{status}</span>
                <strong>{title}</strong>
                <small>{meta}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workspace" className="product-grid">
        <div className="panel large-panel">
          <div className="section-heading">
            <p>Workspace</p>
            <h2>Проекты без хаоса</h2>
          </div>
          <div className="kanban">
            {["Идеи", "Генерация", "Ревью"].map((column, index) => (
              <article key={column}>
                <h3>{column}</h3>
                <div className="task-card">
                  <span>0{index + 1}</span>
                  <strong>{projects[index][0]}</strong>
                  <small>{projects[index][1]}</small>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside id="billing" className="panel billing-panel">
          <div className="section-heading">
            <p>Billing</p>
            <h2>Расходы под контролем</h2>
          </div>
          <div className="usage-ring">
            <span>68%</span>
          </div>
          <div className="usage-list">
            <div><span>Генерации</span><b>12 840</b></div>
            <div><span>Команда</span><b>8 мест</b></div>
            <div><span>Бюджет</span><b>$1 240</b></div>
          </div>
        </aside>
      </section>

      <section id="value" className="value-section">
        <div className="section-heading">
          <p>Структура</p>
          <h2>Проекты, ревью и расходы</h2>
        </div>
        <div className="value-grid">
          {workspaceCards.map(([title, text]) => (
            <article key={title}>
              <span />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById("root")).render(<App />)
