"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Level = "beginner" | "basics" | "builder";
type Goal = "ai-basics" | "python-ai" | "automation";
type LangKey = "uz" | "ru" | "en";

const STORAGE_KEY = "ai_academy_assessment_v1";
const LANG_KEY = "ai_academy_lang_v1";
const AVAILABLE_GOALS: Goal[] = ["ai-basics"];

function isLangKey(val: string | null | undefined): val is LangKey {
  return val === "uz" || val === "ru" || val === "en";
}

const langLabels: Record<LangKey, string> = {
  uz: "UZ",
  ru: "RU",
  en: "EN",
};

type GuidanceItem = {
  summary: string;
  firstStep: string;
  tip: string;
};

const goalLevelGuidanceMap: Record<
  LangKey,
  Record<Goal, Record<Level, GuidanceItem>>
> = {
  uz: {
    "ai-basics": {
      beginner: {
        summary:
          "AI’ni oddiy tilda tushunish, xavfsiz sinab ko‘rish va kundalik kichik vazifalarda yordamchi sifatida ishlatish.",
        firstStep:
          "1-modul (Noldan): AI nima qila oladi va nima qila olmaydi — oddiy kundalik savol-javob bilan 3 ta misolni solishtiring.",
        tip: "Avval mukammal prompt izlamang: oddiy gap yozing va javobni qanday aniqlashtirish mumkinligini ko‘ring.",
      },
      basics: {
        summary:
          "Tartibsiz tajribani tizimlashtirish, promptga aniq rol/kontekst/format berish va javob sifatini oshirish.",
        firstStep:
          "1–2-modul (Asosiy): Oldingi AI javoblaringizdagi eng ko‘p uchragan kamchilikni toping va unga aniq shart qo‘shib qayta yozing.",
        tip: "Har safar natija o‘rtacha chiqsa, sababini modeldan emas, avval savoldagi noaniqlikdan qidiring.",
      },
      builder: {
        summary:
          "Tezroq amaliy natijaga o‘tish, ko‘p bosqichli ish oqimlarini (workflow) yig‘ish va takrorlanuvchi vazifalarni standartlashtirish.",
        firstStep:
          "1–3-modul (Amaliy tezlashtirilgan): Bitta takrorlanuvchi vazifa uchun 2 bosqichli prompt zanjiri (tahlil -> tayyor natija) tuzing.",
        tip: "Bir martalik natijada to‘xtab qolmay, uni boshqa kirish ma’lumotlari bilan ham barqaror ishlaydigan shablonga aylantiring.",
      },
    },
    "python-ai": {
      beginner: {
        summary:
          "Dasturlash muhitini o‘rnatish, o‘zgaruvchilar, ro‘yxatlar va sodda funksiyalar orqali Python’ning asosiy mantiqini tushunish.",
        firstStep:
          "1-modul (Noldan): Ism va darajani qabul qilib, qisqa salomlashuv qaytaradigan 1 ta sodda funksiya yozib, terminalda ishga tushiring.",
        tip: "Kodni yodlashga urinmang: har safar 5–10 qatorlik kichik misol yozib, natijani darhol ko‘ring.",
      },
      basics: {
        summary:
          "Fayl/JSON ma’lumotlar bilan ishlash, xatolarni to‘g‘ri ushlash va AI API orqali matn yuborib javob olishni o‘rganish.",
        firstStep:
          "2–3-modul (Asosiy): Oddiy matn yoki JSON faylni o‘qib, natijani ekranga chiqaradigan kichik skript tayyorlang.",
        tip: "API kalitni kod ichiga yozmang — muhit o‘zgaruvchisidan (`.env`) o‘qishni odat qiling.",
      },
      builder: {
        summary:
          "AI API’ga ulangan kichik foydali utilita yoki mini-ilovani tez yig‘ish, kirish/chiqishni barqarorlashtirish va kengaytirish.",
        firstStep:
          "3–4-modul (Amaliy tezlashtirilgan): Foydalanuvchi matnini qabul qilib, uni xulosalaydigan yoki tasniflaydigan minimal skript/ilova yig‘ing.",
        tip: "Avval faqat 1 ta kirish va 1 ta aniq chiqish bilan ishlaydigan minimal versiyani ishga tushiring, keyin yangi funksiya qo‘shing.",
      },
    },
    automation: {
      beginner: {
        summary:
          "Jarayonlarni avtomatlashtirish mantiqini tushunish: qanday hodisa (trigger) jarayonni boshlashi va qadamlar qanday ketma-ket ishlashini ko‘rish.",
        firstStep:
          "1-modul (Noldan): Kundalik takrorlanadigan 1 ta vazifani tanlab, «Hodisa -> Kirish -> AI ishlovi -> Natija» sxemasini qog‘oz yoki matnda yozing.",
        tip: "Avval murakkab agent emas, faqat 2–3 qadamli oddiy avtomatlashtirish zanjiridan boshlang.",
      },
      basics: {
        summary:
          "Kiruvchi ma’lumotlarni filtrlash, AI bosqichiga aniq format berish va murojaat/xabarlarni tartibli tasniflashni o‘rganish.",
        firstStep:
          "2–3-modul (Asosiy): Kiruvchi matnni tozalash va uni aniq toifalarga (masalan, Savol / Muammo / Taklif) ajratadigan prompt qoidasini tuzing.",
        tip: "Bo‘sh yoki keraksiz ma’lumotlarni oldindan filtrlash ham xatolarni, ham ortiqcha ishlovni kamaytiradi.",
      },
      builder: {
        summary:
          "To‘liq ssenariy (workflow) va agent mantiqini sinash, turli test holatlarida tekshirish hamda barqaror ishlashini ta’minlash.",
        firstStep:
          "3–4-modul (Amaliy tezlashtirilgan): Tayyor ssenariyni kamida 3 xil kirish (oddiy holat, uzun matn, noto‘g‘ri/bo‘sh kirish) bilan tekshirib ko‘ring.",
        tip: "Avtomatik ishga tushirishdan oldin har bir bosqichni alohida test ma’lumot bilan qo‘lda sinab oling.",
      },
    },
  },
  ru: {
    "ai-basics": {
      beginner: {
        summary:
          "Понять AI простыми словами, безопасно протестировать и использовать как помощника в повседневных небольших задачах.",
        firstStep:
          "Модуль 1 (С нуля): Что умеет AI, а чего нет — сравните 3 примера с обычными бытовыми вопросами и ответами.",
        tip: "Не ищите сразу идеальный промпт: напишите простую фразу и посмотрите, как уточнить ответ.",
      },
      basics: {
        summary:
          "Систематизировать разрозненный опыт, задавать роли/контекст/формат и повышать качество ответов.",
        firstStep:
          "Модули 1–2 (Базовый): Найдите частый недостаток в прошлых ответах AI и перепишите запрос с чёткими условиями.",
        tip: "Если результат средний, сначала проверьте неясность в самом запросе, а не вините модель.",
      },
      builder: {
        summary:
          "Быстрее переходить к практике, собирать многошаговые цепочки (workflow) и стандартизировать повторяющиеся задачи.",
        firstStep:
          "Модули 1–3 (Практический ускоренный): Соберите двухшаговую цепочку промптов (анализ -> готовый результат) для частой задачи.",
        tip: "Не останавливайтесь на разовом результате — превратите его в шаблон для разных входных данных.",
      },
    },
    "python-ai": {
      beginner: {
        summary:
          "Настроить окружение и понять базовую логику Python через переменные, списки и простые функции.",
        firstStep:
          "Модуль 1 (С нуля): Напишите простую функцию, которая принимает имя и уровень и возвращает короткое приветствие.",
        tip: "Не пытайтесь заучивать код: пишите короткие примеры на 5–10 строк и сразу смотрите результат.",
      },
      basics: {
        summary:
          "Работать с файлами/JSON, обрабатывать ошибки и отправлять запросы к AI API из кода.",
        firstStep:
          "Модули 2–3 (Базовый): Подготовьте небольшой скрипт, который читает текст или JSON и выводит результат.",
        tip: "Не храните ключи API в коде — читайте их из переменных окружения (`.env`).",
      },
      builder: {
        summary:
          "Быстро собирать полезные утилиты или мини-приложения с AI API и повышать их надёжность.",
        firstStep:
          "Модули 3–4 (Практический ускоренный): Соберите минимальный скрипт или приложение, которое кратко резюмирует или классифицирует текст.",
        tip: "Сначала запустите минимальную версию с 1 входом и 1 выходом, затем добавляйте новые функции.",
      },
    },
    automation: {
      beginner: {
        summary:
          "Понять логику автоматизации: какой триггер запускает процесс и как шаги идут друг за другом.",
        firstStep:
          "Модуль 1 (С нуля): Выберите 1 повторяющуюся задачу и опишите схему «Событие -> Вход -> Обработка AI -> Результат».",
        tip: "Начинайте не со сложного агента, а с простой цепочки из 2–3 шагов.",
      },
      basics: {
        summary:
          "Фильтровать входящие данные, задавать формат для AI и аккуратно распределять обращения по категориям.",
        firstStep:
          "Модули 2–3 (Базовый): Составьте правило промпта, которое очищает текст и делит его на категории (Вопрос / Проблема / Идея).",
        tip: "Предварительная фильтрация пустых и лишних данных экономит время и снижает ошибки.",
      },
      builder: {
        summary:
          "Проверять сценарии и логику агентов на разных тестовых кейсах и обеспечивать стабильную работу.",
        firstStep:
          "Модули 3–4 (Практический ускоренный): Проверьте сценарий минимум на 3 типах входа (обычный, длинный текст, пустой/неверный ввод).",
        tip: "Перед запуском в автоматическом режиме проверьте каждый шаг вручную на тестовых данных.",
      },
    },
  },
  en: {
    "ai-basics": {
      beginner: {
        summary:
          "Understand AI in plain language, test it safely, and use it as a helper for everyday small tasks.",
        firstStep:
          "Module 1 (Beginner): What AI can and cannot do — compare 3 examples with everyday Q&A.",
        tip: "Don’t chase a ‘magic’ prompt first: write a simple sentence and see how clarifying constraints improves the answer.",
      },
      basics: {
        summary:
          "Organize ad-hoc experiments, specify role/context/format in prompts, and improve answer quality.",
        firstStep:
          "Modules 1–2 (Core): Spot a common flaw in past AI outputs and rewrite the prompt with explicit rules.",
        tip: "When output feels average, check ambiguity in your prompt first rather than blaming the model.",
      },
      builder: {
        summary:
          "Move faster to practical results, build multi-step workflows, and standardize recurring tasks.",
        firstStep:
          "Modules 1–3 (Accelerated): Create a 2-step prompt chain (analysis -> final output) for a recurring task.",
        tip: "Don’t stop at a one-off output — turn it into a reusable template across different inputs.",
      },
    },
    "python-ai": {
      beginner: {
        summary:
          "Set up your environment and grasp core Python logic with variables, lists, and simple functions.",
        firstStep:
          "Module 1 (Beginner): Write a simple function taking a name and level and returning a short greeting.",
        tip: "Avoid memorizing code: write 5–10 line snippets and run them right away to see what happens.",
      },
      basics: {
        summary:
          "Work with files/JSON, handle errors cleanly, and call an AI API from code.",
        firstStep:
          "Modules 2–3 (Core): Build a small script that reads text or JSON and prints a structured result.",
        tip: "Never hardcode API keys — load them from environment variables (`.env`).",
      },
      builder: {
        summary:
          "Quickly build useful utilities or mini-apps powered by AI APIs and stabilize inputs/outputs.",
        firstStep:
          "Modules 3–4 (Accelerated): Build a minimal script or app that summarizes or classifies input text.",
        tip: "Ship a minimal version with 1 input and 1 clear output first, then add extra features.",
      },
    },
    automation: {
      beginner: {
        summary:
          "Understand automation logic: what trigger starts a flow and how steps run in sequence.",
        firstStep:
          "Module 1 (Beginner): Pick 1 repetitive task and sketch «Trigger -> Input -> AI Step -> Output».",
        tip: "Start with a 2–3 step workflow rather than a complex multi-agent setup.",
      },
      basics: {
        summary:
          "Filter incoming data, enforce output schemas for AI, and categorize messages reliably.",
        firstStep:
          "Modules 2–3 (Core): Write a prompt rule that cleans incoming text and sorts it into categories (Question / Issue / Idea).",
        tip: "Filtering empty or noisy inputs early reduces errors and saves extra processing.",
      },
      builder: {
        summary:
          "Test full workflows and agent logic across edge cases and keep runs reliable.",
        firstStep:
          "Modules 3–4 (Accelerated): Test your workflow on at least 3 inputs (normal, long text, empty/invalid input).",
        tip: "Test each step manually with sample data before turning on automated runs.",
      },
    },
  },
};

const levelLabelMap: Record<LangKey, Record<Level, string>> = {
  uz: {
    beginner: "Noldan boshlayman (tajribam yo‘q)",
    basics: "Boshlang‘ich tushuncham bor",
    builder: "Ozroq kod / vositalar bilan ishlaganman",
  },
  ru: {
    beginner: "Начинаю с нуля (опыта нет)",
    basics: "Есть базовое понимание",
    builder: "Немного работал с кодом / инструментами",
  },
  en: {
    beginner: "Starting from scratch (no prior experience)",
    basics: "I have basic familiarity",
    builder: "Some experience with code / tools",
  },
};

const roadmapMapByLang: Record<
  LangKey,
  Record<Goal, { title: string; focus: string; available: boolean }>
> = {
  uz: {
    "ai-basics": {
      title: "AI Asoslari va Amaliy Prompt / Ish oqimlari",
      focus:
        "AI’ni kundalik va ish vazifalarida to‘g‘ri qo‘llash, tahlil va natija olish.",
      available: true,
    },
    "python-ai": {
      title: "Python + AI Ilovalar",
      focus:
        "Python asoslari, fayl/JSON ishlov berish, API’lar va AI bilan ishlaydigan kichik loyihalar.",
      available: false,
    },
    automation: {
      title: "AI Avtomatlashtirish va Agentlar",
      focus:
        "Jarayonlarni avtomatlashtirish, ma’lumot oqimlari va amaliy bot/workflow loyihalari.",
      available: false,
    },
  },
  ru: {
    "ai-basics": {
      title: "Основы AI и практические промпты / рабочие процессы",
      focus:
        "Применение AI в повседневных и рабочих задачах, анализ и получение результата.",
      available: true,
    },
    "python-ai": {
      title: "Python + AI приложения",
      focus:
        "Основы Python, работа с файлами/JSON, API и небольшие проекты с AI.",
      available: false,
    },
    automation: {
      title: "AI автоматизация и агенты",
      focus:
        "Автоматизация процессов, потоки данных и практические сценарии/боты.",
      available: false,
    },
  },
  en: {
    "ai-basics": {
      title: "AI Basics & Practical Prompts / Workflows",
      focus:
        "Using AI effectively in everyday and work tasks, analysis, and clear outputs.",
      available: true,
    },
    "python-ai": {
      title: "Python + AI Apps",
      focus:
        "Python fundamentals, file/JSON handling, APIs, and small AI-powered projects.",
      available: false,
    },
    automation: {
      title: "AI Automation & Agents",
      focus:
        "Workflow automation, data pipelines, and practical automation/bot scenarios.",
      available: false,
    },
  },
};

const pageUiText: Record<
  LangKey,
  {
    roadmapLink: string;
    homeLink: string;
    badge: string;
    title: string;
    subtitleBeforeBold: string;
    subtitleBold: string;
    subtitleAfterBold: string;
    q1Label: string;
    q2Label: string;
    activeBadge: string;
    upcomingBadge: string;
    saveButton: string;
    savedHeader: string;
    levelLabel: string;
    goalLabel: string;
    approachLabel: string;
    firstStepLabel: string;
    tipLabel: string;
    openRoadmapButton: string;
  }
> = {
  uz: {
    roadmapLink: "Yo‘l xaritasi",
    homeLink: "Bosh sahifa",
    badge: "AI Assessment (MVP) — 1-bosqich: AI Asoslari",
    title: "Boshlang‘ich daraja va maqsadni aniqlash",
    subtitleBeforeBold: "Birinchi bosqichda asosiy e’tibor ",
    subtitleBold: "AI Asoslari",
    subtitleAfterBold:
      " yo‘nalishiga qaratilgan. Darajangizni tanlang va shaxsiy yo‘l xaritasini boshlang.",
    q1Label: "1. Hozirgi darajangiz qanday?",
    q2Label: "2. Yo‘nalish (1-bosqichda AI Asoslari faol)",
    activeBadge: "Faol",
    upcomingBadge: "Keyingi bosqich",
    saveButton: "Shaxsiy tavsiyani ko‘rish va saqlash",
    savedHeader: "Tavsiya etilgan yo‘l xaritasi (saqlangan)",
    levelLabel: "Daraja:",
    goalLabel: "Yo‘nalish maqsadi:",
    approachLabel: "Darajaga mos yondashuv:",
    firstStepLabel: "Birinchi qadam:",
    tipLabel: "Tavsiya:",
    openRoadmapButton: "O‘quv yo‘l xaritasini ochish →",
  },
  ru: {
    roadmapLink: "Дорожная карта",
    homeLink: "Главная",
    badge: "AI Assessment (MVP) — Этап 1: Основы AI",
    title: "Определение стартового уровня и цели",
    subtitleBeforeBold: "На первом этапе основной фокус на направлении ",
    subtitleBold: "Основы AI",
    subtitleAfterBold:
      ". Выберите свой уровень и откройте персональную дорожную карту.",
    q1Label: "1. Какой у вас текущий уровень?",
    q2Label: "2. Направление (на 1-м этапе активно «Основы AI»)",
    activeBadge: "Активно",
    upcomingBadge: "Следующий этап",
    saveButton: "Показать и сохранить рекомендацию",
    savedHeader: "Рекомендуемая дорожная карта (сохранено)",
    levelLabel: "Уровень:",
    goalLabel: "Цель направления:",
    approachLabel: "Подход под ваш уровень:",
    firstStepLabel: "Первый шаг:",
    tipLabel: "Совет:",
    openRoadmapButton: "Открыть дорожную карту обучения →",
  },
  en: {
    roadmapLink: "Roadmap",
    homeLink: "Home",
    badge: "AI Assessment (MVP) — Stage 1: AI Basics",
    title: "Assess starting level & learning goal",
    subtitleBeforeBold: "Stage 1 focuses primarily on ",
    subtitleBold: "AI Basics",
    subtitleAfterBold:
      ". Select your level and open your personalized roadmap.",
    q1Label: "1. What is your current level?",
    q2Label: "2. Track (AI Basics is active in Stage 1)",
    activeBadge: "Active",
    upcomingBadge: "Next stage",
    saveButton: "View & save recommendation",
    savedHeader: "Recommended roadmap (saved)",
    levelLabel: "Level:",
    goalLabel: "Track goal:",
    approachLabel: "Approach for your level:",
    firstStepLabel: "First step:",
    tipLabel: "Tip:",
    openRoadmapButton: "Open learning roadmap →",
  },
};

export default function AssessmentPage() {
  const [lang, setLang] = useState<LangKey>("uz");
  const [level, setLevel] = useState<Level>("beginner");
  const [goal, setGoal] = useState<Goal>("ai-basics");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (isLangKey(savedLang)) {
        setLang(savedLang);
      }

      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as {
        level?: Level;
        goal?: Goal;
        submitted?: boolean;
      };

      if (
        parsed.level === "beginner" ||
        parsed.level === "basics" ||
        parsed.level === "builder"
      ) {
        setLevel(parsed.level);
      }

      if (parsed.goal && AVAILABLE_GOALS.includes(parsed.goal)) {
        setGoal(parsed.goal);
      } else {
        setGoal("ai-basics");
      }

      if (parsed.submitted) {
        setSubmitted(true);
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

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const activeGoal: Goal = AVAILABLE_GOALS.includes(goal) ? goal : "ai-basics";
    setGoal(activeGoal);
    setSubmitted(true);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ level, goal: activeGoal, submitted: true })
      );
    } catch {
      // localStorage yozishda xato bo'lsa jim o'tkazib yuboramiz
    }
  };

  const ui = pageUiText[lang];
  const roadmapMap = roadmapMapByLang[lang];
  const levelLabel = levelLabelMap[lang];
  const activeGoalKey: Goal = AVAILABLE_GOALS.includes(goal) ? goal : "ai-basics";
  const recommended = roadmapMap[activeGoalKey];
  const currentGuidance = goalLevelGuidanceMap[lang][activeGoalKey][level];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link href="/roadmap" className="text-slate-300 hover:text-white">
              {ui.roadmapLink}
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white">
              {ui.homeLink}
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
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-14">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          {ui.badge}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {ui.title}
        </h1>
        <p className="mt-3 text-slate-400">
          {ui.subtitleBeforeBold}
          <strong>{ui.subtitleBold}</strong>
          {ui.subtitleAfterBold}
        </p>

        <form
          onSubmit={handleSave}
          className="mt-8 space-y-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8"
        >
          <div>
            <label className="block text-base font-semibold text-white">
              {ui.q1Label}
            </label>
            <div className="mt-3 grid gap-3">
              {(["beginner", "basics", "builder"] as Level[]).map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    setLevel(item);
                    setSubmitted(false);
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                    level === item
                      ? "border-indigo-500 bg-indigo-600/20 text-white"
                      : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {levelLabel[item]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-base font-semibold text-white">
              {ui.q2Label}
            </label>
            <div className="mt-3 grid gap-3">
              {(["ai-basics", "python-ai", "automation"] as Goal[]).map(
                (item) => {
                  const info = roadmapMap[item];
                  const isSelected = goal === item && info.available;

                  return (
                    <button
                      type="button"
                      key={item}
                      disabled={!info.available}
                      onClick={() => {
                        if (!info.available) return;
                        setGoal(item);
                        setSubmitted(false);
                      }}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        !info.available
                          ? "cursor-not-allowed border-slate-800/70 bg-slate-950/40 text-slate-500 opacity-70"
                          : isSelected
                          ? "border-indigo-500 bg-indigo-600/20 text-white"
                          : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <span>{info.title}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs ${
                          info.available
                            ? "bg-indigo-500/20 text-indigo-300"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {info.available ? ui.activeBadge : ui.upcomingBadge}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            {ui.saveButton}
          </button>
        </form>

        {submitted && (
          <div className="mt-8 rounded-2xl border border-indigo-500/40 bg-indigo-950/30 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
              {ui.savedHeader}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              {recommended.title}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              <strong>{ui.levelLabel}</strong> {levelLabel[level]}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              <strong>{ui.goalLabel}</strong> {recommended.focus}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              <strong>{ui.approachLabel}</strong> {currentGuidance.summary}
            </p>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-indigo-200">
              <strong>{ui.firstStepLabel}</strong> {currentGuidance.firstStep}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              <strong>{ui.tipLabel}</strong> {currentGuidance.tip}
            </p>
            <div className="mt-6">
              <Link
                href={`/roadmap?goal=${activeGoalKey}&level=${level}`}
                className="inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                {ui.openRoadmapButton}
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}