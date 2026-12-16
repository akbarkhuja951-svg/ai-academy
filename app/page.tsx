"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type LangKey = "uz" | "ru" | "en";

const LANG_KEY = "ai_academy_lang_v1";

function isLangKey(val: string | null | undefined): val is LangKey {
  return val === "uz" || val === "ru" || val === "en";
}

const langLabels: Record<LangKey, string> = {
  uz: "UZ",
  ru: "RU",
  en: "EN",
};

const homeContent: Record<
  LangKey,
  {
    roadmapNav: string;
    assessmentNav: string;
    badgeNoCode: string;
    badgePlatform: string;
    heroTitlePrefix: string;
    heroTitleHighlight: string;
    heroDesc: string;
    startBtn: string;
    roadmapBtn: string;
    sectionsLabel: string;
    sectionProcess: string;
    sectionSample: string;
    sectionProjects: string;
    sectionTracks: string;
    processHeading: string;
    processSubheading: string;
    stepUnit: string;
    processSteps: { step: string; title: string; desc: string }[];
    sampleBadge: string;
    sampleDuration: string;
    sampleTitle: string;
    sampleDescBeforeRole: string;
    sampleRole: string;
    sampleMid1: string;
    sampleDeadline: string;
    sampleMid2: string;
    sampleFormat: string;
    sampleDescAfter: string;
    samplePromptLabel: string;
    samplePromptText: string;
    sampleQuizLabel: string;
    sampleQuizQuestion: string;
    sampleQuizAnswer: string;
    sampleLinkText: string;
    projectsBadge: string;
    projectsTitle: string;
    projectsDesc: string;
    projectsList: { label: string; text: string }[];
    forWhomLabel: string;
    forWhomText: string;
    tracks: { name: string; detail: string; href: string }[];
  }
> = {
  uz: {
    roadmapNav: "Yo‘l xaritasi",
    assessmentNav: "Darajani aniqlash",
    badgeNoCode: "Kod yozishni bilmaydiganlar ham boshlashi mumkin",
    badgePlatform: "Bosqichma-bosqich amaliy o‘quv platformasi",
    heroTitlePrefix: "Noldan boshlang,",
    heroTitleHighlight: "AI yordamida amaliy loyiha yarating",
    heroDesc:
      "Bu yerda o‘quv materiali, tayyor promptlar va tekshiruv savollari orqali prompt yozish, Python’da AI ulash yoki avtomatlashtirish bo‘yicha o‘z darajangizga mos amaliy mashqlar bajarasiz.",
    startBtn: "Darajani aniqlash va boshlash →",
    roadmapBtn: "Yo‘l xaritasini ko‘rish",
    sectionsLabel: "Bo‘limlar:",
    sectionProcess: "3 qadamli jarayon",
    sectionSample: "Dars namunasi",
    sectionProjects: "Loyiha namunalari",
    sectionTracks: "3 ta yo‘nalish",
    processHeading: "O‘rganish jarayoni — 3 qadam",
    processSubheading:
      "Darajangizni aniqlang → o‘quv materiali va mashqlarni bajaring → loyihangizni yarating",
    stepUnit: "qadam",
    processSteps: [
      {
        step: "01",
        title: "Darajangizni aniqlang",
        desc: "Tajribangiz va maqsadingizga mos yo‘nalish hamda boshlang‘ich qadamni tanlang.",
      },
      {
        step: "02",
        title: "O‘quv materiali va mashqlarni bajaring",
        desc: "Moduldagi tushuntirishlarni o‘qing, tayyor promptlar bilan mashq qiling va tekshiruv savolini yeching.",
      },
      {
        step: "03",
        title: "Loyihangizni yarating",
        desc: "Tanlagan yo‘nalishingiz bo‘yicha shaxsiy yoki o‘quv mini-loyihangizni sinab ko‘ring.",
      },
    ],
    sampleBadge: "Dars namunasi • AI Asoslari (2-modul)",
    sampleDuration: "2 daqiqalik mashq",
    sampleTitle: "Aniq prompt qanday tuziladi?",
    sampleDescBeforeRole: "Oddiy «Menga o‘qish rejasini tuzib ber» degan so‘rov o‘rniga ",
    sampleRole: "rol",
    sampleMid1: ", ",
    sampleDeadline: "muddat",
    sampleMid2: " va ",
    sampleFormat: "format",
    sampleDescAfter: "ni aytsangiz, AI darhol tartibli jadval beradi.",
    samplePromptLabel: "Sinash uchun tayyor prompt:",
    samplePromptText:
      "«Sen o‘quv metodisti bo‘lib ishlagin. Men o‘rganish jadvali tuzmoqchiman. 1 haftalik sodda o‘quv rejasini har kuni 45 daqiqaga mo‘ljallab, jadval ko‘rinishida yozib ber.»",
    sampleQuizLabel: "Tekshiruv savoli:",
    sampleQuizQuestion:
      "Javobni aniqroq qilish uchun promptda nimani ko‘rsatish foydali? —",
    sampleQuizAnswer: "Rol, vaziyat/chegaralar va kerakli javob formatini.",
    sampleLinkText: "2-modul va boshqa darslarni ko‘rish →",
    projectsBadge: "Mashq va amaliyot yo‘nalishlari",
    projectsTitle: "Mumkin bo‘lgan loyiha namunalari",
    projectsDesc:
      "Modullardagi mashqlar asosida o‘zingiz sinab ko‘rishingiz mumkin bo‘lgan kichik amaliy g‘oyalar:",
    projectsList: [
      {
        label: "Ish oqimi namunasi:",
        text: "matnni asosiy fikrlarga ajratish va vazifalarni tartiblash prompt shabloni",
      },
      {
        label: "Python mashq namunasi:",
        text: "JSON faylni o‘qish/saqlash yoki qisqa xulosa chiqaruvchi kichik skript",
      },
      {
        label: "Avtomatlashtirish namunasi:",
        text: "kiruvchi xabarlarni filtrlash va toifaga ajratish ssenariysi",
      },
    ],
    forWhomLabel: "Kimlar uchun:",
    forWhomText:
      "Kod yozishni bilmaydiganlar ham boshlashi mumkin, dasturchi yoki mutaxassislar esa kod va avtomatlashtirish mashqlariga o‘tadi.",
    tracks: [
      {
        name: "AI Asoslari",
        detail: "Prompt muhandisligi, matn tahlili va shaxsiy ish oqimlari",
        href: "/roadmap?goal=ai-basics",
      },
      {
        name: "Python + AI Ilovalar",
        detail: "Kod, JSON/fayllar, AI API va kichik foydali ilovalar",
        href: "/roadmap?goal=python-ai",
      },
      {
        name: "AI Avtomatlashtirish",
        detail: "Triggerlar, filtrlash, ssenariylar va agent mantiqi",
        href: "/roadmap?goal=automation",
      },
    ],
  },
  ru: {
    roadmapNav: "Дорожная карта",
    assessmentNav: "Определить уровень",
    badgeNoCode: "Можно начать даже без опыта программирования",
    badgePlatform: "Пошаговая практическая обучающая платформа",
    heroTitlePrefix: "Начните с нуля,",
    heroTitleHighlight: "создайте практический проект с AI",
    heroDesc:
      "Здесь вы выполняете практические задания под свой уровень по написанию промптов, подключению AI на Python или автоматизации с помощью материалов, готовых промптов и проверочных вопросов.",
    startBtn: "Определить уровень и начать →",
    roadmapBtn: "Открыть дорожную карту",
    sectionsLabel: "Разделы:",
    sectionProcess: "3 шага обучения",
    sectionSample: "Пример урока",
    sectionProjects: "Примеры проектов",
    sectionTracks: "3 направления",
    processHeading: "Процесс обучения — 3 шага",
    processSubheading:
      "Определите уровень → изучите материалы и выполните задания → создайте проект",
    stepUnit: "шаг",
    processSteps: [
      {
        step: "01",
        title: "Определите свой уровень",
        desc: "Выберите направление и стартовый шаг под ваш опыт и цель.",
      },
      {
        step: "02",
        title: "Изучайте материалы и решайте задания",
        desc: "Читайте объяснения в модулях, практикуйтесь с готовыми промптами и отвечайте на проверочные вопросы.",
      },
      {
        step: "03",
        title: "Создайте свой проект",
        desc: "Соберите и проверьте личный или учебный мини-проект по выбранному направлению.",
      },
    ],
    sampleBadge: "Пример урока • Основы AI (Модуль 2)",
    sampleDuration: "Упражнение на 2 минуты",
    sampleTitle: "Как составить точный промпт?",
    sampleDescBeforeRole: "Вместо простого запроса «Составь мне план обучения» укажите ",
    sampleRole: "роль",
    sampleMid1: ", ",
    sampleDeadline: "срок",
    sampleMid2: " и ",
    sampleFormat: "формат",
    sampleDescAfter: " — и AI сразу выдаст структурированную таблицу.",
    samplePromptLabel: "Готовый промпт для проверки:",
    samplePromptText:
      "«Работай как учебный методист. Мне нужно составить график занятий. Составь простой план обучения на 1 неделю по 45 минут в день в виде таблицы.»",
    sampleQuizLabel: "Контрольный вопрос:",
    sampleQuizQuestion:
      "Что полезно уточнить в промпте для более точного ответа? —",
    sampleQuizAnswer: "Роль, контекст/ограничения и нужный формат ответа.",
    sampleLinkText: "Посмотреть 2-й модуль и другие уроки →",
    projectsBadge: "Направления практики",
    projectsTitle: "Возможные примеры проектов",
    projectsDesc:
      "Небольшие практические идеи на базе упражнений из модулей, которые можно протестировать самостоятельно:",
    projectsList: [
      {
        label: "Пример рабочего процесса:",
        text: "шаблон промпта для выделения главных мыслей из текста и упорядочивания задач",
      },
      {
        label: "Пример задания на Python:",
        text: "небольшой скрипт для чтения/сохранения JSON или формирования краткой сводки",
      },
      {
        label: "Пример автоматизации:",
        text: "сценарий фильтрации входящих сообщений и распределения по категориям",
      },
    ],
    forWhomLabel: "Для кого:",
    forWhomText:
      "Начать могут те, кто не умеет кодить, а разработчики и специалисты перейдут к задачам с кодом и автоматизацией.",
    tracks: [
      {
        name: "Основы AI",
        detail: "Промпт-инжиниринг, анализ текста и личные рабочие процессы",
        href: "/roadmap?goal=ai-basics",
      },
      {
        name: "Python + AI приложения",
        detail: "Код, JSON/файлы, AI API и небольшие полезные приложения",
        href: "/roadmap?goal=python-ai",
      },
      {
        name: "AI автоматизация",
        detail: "Триггеры, фильтрация, сценарии и логика агентов",
        href: "/roadmap?goal=automation",
      },
    ],
  },
  en: {
    roadmapNav: "Roadmap",
    assessmentNav: "Skill Check",
    badgeNoCode: "Beginners with zero coding experience can start",
    badgePlatform: "Step-by-step hands-on learning platform",
    heroTitlePrefix: "Start from scratch,",
    heroTitleHighlight: "build a practical project with AI",
    heroDesc:
      "Practice prompt writing, connecting AI in Python, or workflow automation at your own level using structured lessons, ready-to-use prompts, and check-in questions.",
    startBtn: "Check level & start →",
    roadmapBtn: "View roadmap",
    sectionsLabel: "Sections:",
    sectionProcess: "3-step flow",
    sectionSample: "Lesson sample",
    sectionProjects: "Project ideas",
    sectionTracks: "3 tracks",
    processHeading: "Learning process — 3 steps",
    processSubheading:
      "Check your level → complete lessons & exercises → build your project",
    stepUnit: "step",
    processSteps: [
      {
        step: "01",
        title: "Check your level",
        desc: "Pick the track and starting step that match your current background and goal.",
      },
      {
        step: "02",
        title: "Complete lessons & exercises",
        desc: "Read module explanations, practice with ready prompts, and answer check-in questions.",
      },
      {
        step: "03",
        title: "Build your project",
        desc: "Create and test a personal or learning mini-project in your chosen track.",
      },
    ],
    sampleBadge: "Lesson sample • AI Basics (Module 2)",
    sampleDuration: "2-minute exercise",
    sampleTitle: "How do you write a clear prompt?",
    sampleDescBeforeRole: "Instead of a vague request like “Make me a study plan”, specify ",
    sampleRole: "role",
    sampleMid1: ", ",
    sampleDeadline: "timeframe",
    sampleMid2: ", and ",
    sampleFormat: "format",
    sampleDescAfter: " so AI immediately returns a structured table.",
    samplePromptLabel: "Ready prompt to try:",
    samplePromptText:
      "“Act as a learning designer. I want to build a study schedule. Create a simple 1-week study plan for 45 minutes per day formatted as a table.”",
    sampleQuizLabel: "Check-in question:",
    sampleQuizQuestion:
      "What helps make a prompt answer more accurate? —",
    sampleQuizAnswer: "Role, context/constraints, and desired output format.",
    sampleLinkText: "View Module 2 and other lessons →",
    projectsBadge: "Practice & hands-on ideas",
    projectsTitle: "Sample mini-projects",
    projectsDesc:
      "Small practical ideas based on module exercises that you can try on your own:",
    projectsList: [
      {
        label: "Workflow sample:",
        text: "prompt template for extracting key points from text and organizing tasks",
      },
      {
        label: "Python exercise sample:",
        text: "small script to read/save JSON or generate a concise summary",
      },
      {
        label: "Automation sample:",
        text: "scenario for filtering incoming messages and sorting them into categories",
      },
    ],
    forWhomLabel: "Who it’s for:",
    forWhomText:
      "Non-coders can start right away, while developers and specialists can dive into code and automation exercises.",
    tracks: [
      {
        name: "AI Basics",
        detail: "Prompt engineering, text analysis, and personal workflows",
        href: "/roadmap?goal=ai-basics",
      },
      {
        name: "Python + AI Apps",
        detail: "Code, JSON/files, AI APIs, and small useful apps",
        href: "/roadmap?goal=python-ai",
      },
      {
        name: "AI Automation",
        detail: "Triggers, filtering, workflows, and agent logic",
        href: "/roadmap?goal=automation",
      },
    ],
  },
};

export default function Home() {
  const [lang, setLang] = useState<LangKey>("uz");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (isLangKey(saved)) {
        setLang(saved);
      }
    } catch {
      // localStorage o'qishda xato bo'lsa jim o'tkazib yuboramiz
    }
  }, []);

  const handleSelectLang = (nextLang: LangKey) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_KEY, nextLang);
    } catch {
      // localStorage yozishda xato bo'lsa jim o'tkazib yuboramiz
    }
  };

  const c = homeContent[lang];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />

      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/85 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-xl font-extrabold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm">
            <Link
              href="/roadmap"
              className="text-slate-300 transition hover:text-white"
            >
              {c.roadmapNav}
            </Link>
            <Link
              href="/assessment"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-500"
            >
              {c.assessmentNav}
            </Link>
            <div className="flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5">
              {(["uz", "ru", "en"] as LangKey[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSelectLang(item)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    lang === item
                      ? "bg-indigo-600 text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {langLabels[item]}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-5xl px-6 pt-10 pb-16 sm:pt-12">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-indigo-300">
            {c.badgeNoCode}
          </span>
          <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1 text-slate-300">
            {c.badgePlatform}
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight leading-tight sm:text-5xl">
          {c.heroTitlePrefix}{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
            {c.heroTitleHighlight}
          </span>
        </h1>

        <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {c.heroDesc}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3.5">
          <Link
            href="/assessment"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            {c.startBtn}
          </Link>
          <Link
            href="/roadmap"
            className="rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-500/50 hover:bg-slate-900"
          >
            {c.roadmapBtn}
          </Link>
        </div>

        {/* Sahifa bo'limlariga tez o'tish menyusi */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-y border-slate-800/80 py-3 text-xs text-slate-400">
          <span className="mr-1 font-medium text-slate-500">
            {c.sectionsLabel}
          </span>
          <a
            href="#jarayon"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {c.sectionProcess}
          </a>
          <a
            href="#namuna"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {c.sectionSample}
          </a>
          <a
            href="#loyihalar"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {c.sectionProjects}
          </a>
          <a
            href="#yonalishlar"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {c.sectionTracks}
          </a>
        </div>

        {/* 1. O'rganish jarayoni — 3 qadam */}
        <div id="jarayon" className="mt-8 scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-300">
              {c.processHeading}
            </h2>
            <span className="text-xs text-slate-400">{c.processSubheading}</span>
          </div>

          <div className="mt-3 grid gap-4 md:grid-cols-3">
            {c.processSteps.map((item, index) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 transition hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-300">
                    {item.step}-{c.stepUnit}
                  </span>
                  {index < c.processSteps.length - 1 && (
                    <span className="hidden text-xs text-slate-500 md:inline">
                      →
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Dars namunasi + Mumkin bo'lgan loyiha namunalari */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <div
            id="namuna"
            className="scroll-mt-20 rounded-2xl border border-indigo-500/30 bg-slate-900/75 p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                {c.sampleBadge}
              </span>
              <span className="text-xs text-slate-400">{c.sampleDuration}</span>
            </div>

            <h2 className="mt-3 text-lg font-bold text-white">
              {c.sampleTitle}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {c.sampleDescBeforeRole}
              <strong className="text-white">{c.sampleRole}</strong>
              {c.sampleMid1}
              <strong className="text-white">{c.sampleDeadline}</strong>
              {c.sampleMid2}
              <strong className="text-white">{c.sampleFormat}</strong>
              {c.sampleDescAfter}
            </p>

            <div className="mt-3.5 rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {c.samplePromptLabel}
              </p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-indigo-200">
                {c.samplePromptText}
              </p>
            </div>

            <div className="mt-3.5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3 text-xs text-slate-300">
              <strong className="text-emerald-300">{c.sampleQuizLabel}</strong>{" "}
              {c.sampleQuizQuestion}{" "}
              <span className="text-white">{c.sampleQuizAnswer}</span>
            </div>

            <div className="mt-4">
              <Link
                href="/roadmap?goal=ai-basics"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600/90 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                {c.sampleLinkText}
              </Link>
            </div>
          </div>

          <div
            id="loyihalar"
            className="flex scroll-mt-20 flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 lg:col-span-5"
          >
            <div>
              <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                {c.projectsBadge}
              </span>
              <h2 className="mt-3 text-lg font-bold text-white">
                {c.projectsTitle}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {c.projectsDesc}
              </p>

              <ul className="mt-3.5 space-y-2 text-xs text-slate-300 sm:text-sm">
                {c.projectsList.map((proj) => (
                  <li key={proj.label}>
                    • <strong className="text-white">{proj.label}</strong>{" "}
                    {proj.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <p className="text-xs text-slate-400">
                {c.forWhomLabel}{" "}
                <span className="text-slate-200">{c.forWhomText}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Yo'nalishlar qisqa ko'rinishi */}
        <div id="yonalishlar" className="mt-6 scroll-mt-20 grid gap-3 sm:grid-cols-3">
          {c.tracks.map((track) => (
            <Link
              key={track.name}
              href={track.href}
              className="rounded-xl border border-slate-800/90 bg-slate-900/50 px-4 py-3.5 transition hover:border-indigo-500/40 hover:bg-slate-900/80"
            >
              <p className="text-sm font-bold text-white">{track.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {track.detail}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}