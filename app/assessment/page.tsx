"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthSyncBar from "@/components/AuthSyncBar";
import { getSupabaseClient } from "@/lib/supabase";
import { CloudProgress, saveCloudProgress } from "@/lib/sync";
import { GoalKey, LevelKey, levelLabels } from "@/data/courses";
import { LangKey, langLabels } from "@/data/i18n";

const STORAGE_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";
const CAPSTONE_KEY = "ai_academy_capstone_v1";
const LANG_KEY = "ai_academy_lang_v1";

type AssessmentQuestion = {
  id: string;
  question: Record<LangKey, string>;
  options: Record<LangKey, { label: string; score: number }[]>;
};

const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: "q1-fact-check",
    question: {
      uz: "1. AI javobida aniq raqam yoki fakt chiqsa, siz odatda nima qilasiz?",
      ru: "1. Если в ответе ИИ есть конкретная цифра или факт, что вы обычно делаете?",
      en: "1. When an AI response includes a specific number or fact, what do you usually do?",
    },
    options: {
      uz: [
        {
          label: "AI’ni endi o‘rganyapman, tekshirish usullarini hali bilmayman",
          score: 0,
        },
        {
          label: "Shubhali joyini ko‘rib, ishonchli manbadan tekshiraman",
          score: 1,
        },
        {
          label: "Manbani tekshiraman, farq yoki cheklovni ajratib qayta so‘rayman",
          score: 2,
        },
      ],
      ru: [
        {
          label: "Только начинаю изучать ИИ, ещё не знаю способов проверки",
          score: 0,
        },
        {
          label: "Отмечаю сомнительное и проверяю по надёжному источнику",
          score: 1,
        },
        {
          label: "Проверяю источник, выделяю нюансы/ограничения и уточняю запрос",
          score: 2,
        },
      ],
      en: [
        {
          label: "I’m new to AI and don’t know verification habits yet",
          score: 0,
        },
        {
          label: "Spot questionable parts and check a reliable source",
          score: 1,
        },
        {
          label: "Verify sources, note edge cases/constraints, and refine the prompt",
          score: 2,
        },
      ],
    },
  },
  {
    id: "q2-prompt-structure",
    question: {
      uz: "2. Topshiriq berishda kontekst, cheklov va javob shaklini qanchalik ishlatasiz?",
      ru: "2. Насколько часто вы задаёте контекст, ограничения и формат ответа?",
      en: "2. How often do you specify context, constraints, and output format?",
    },
    options: {
      uz: [
        { label: "Odatda qisqa va umumiy savol beraman", score: 0 },
        { label: "Ba’zan vazifa va formatni qo‘shaman", score: 1 },
        {
          label: "Muntazam vazifa, kontekst, cheklov va formatni birga yozaman",
          score: 2,
        },
      ],
      ru: [
        { label: "Обычно пишу короткий и общий вопрос", score: 0 },
        { label: "Иногда добавляю задачу и формат", score: 1 },
        {
          label: "Регулярно указываю задачу, контекст, ограничения и формат",
          score: 2,
        },
      ],
      en: [
        { label: "I usually ask a short, broad question", score: 0 },
        { label: "Sometimes I add a task and format", score: 1 },
        {
          label: "I regularly combine task, context, constraints, and format",
          score: 2,
        },
      ],
    },
  },
  {
    id: "q3-privacy",
    question: {
      uz: "3. Maxfiy yoki shaxsiy ma’lumot (parol, hujjat, ichki ma’lumot) bilan ishlash qoidasi:",
      ru: "3. Правило работы с личными или конфиденциальными данными (пароль, документ, внутренние данные):",
      en: "3. Rule for handling personal or sensitive data (passwords, IDs, internal work data):",
    },
    options: {
      uz: [
        { label: "Bu qoidani endi o‘rganyapman", score: 0 },
        { label: "Parol va maxfiy ma’lumotni kiritmaslikka harakat qilaman", score: 1 },
        {
          label: "Hech qachon maxfiy ma’lumot kiritmayman, matnni oldindan tozalayman",
          score: 2,
        },
      ],
      ru: [
        { label: "Только изучаю это правило", score: 0 },
        { label: "Стараюсь не вводить пароли и закрытые данные", score: 1 },
        {
          label: "Никогда не ввожу закрытые данные и заранее очищаю текст",
          score: 2,
        },
      ],
      en: [
        { label: "I’m just learning this rule", score: 0 },
        { label: "I try not to enter passwords or sensitive details", score: 1 },
        {
          label: "I never enter sensitive data and sanitize text beforehand",
          score: 2,
        },
      ],
    },
  },
  {
    id: "q4-tools-code",
    question: {
      uz: "4. Kod, skript yoki avtomatlashtirish jarayonlari bilan tajribangiz qanday?",
      ru: "4. Какой у вас опыт с кодом, скриптами или автоматизацией процессов?",
      en: "4. What is your experience with code, scripts, or workflow automation?",
    },
    options: {
      uz: [
        { label: "Tajribam yo‘q, sodda amaliy ishlardan boshlayman", score: 0 },
        { label: "Mantiqiy sxema yoki oddiy shablonlar bilan ishlaganman", score: 1 },
        {
          label: "Kod/skript yoki avtomatlashtirish vositalarini amalda sinab ko‘rganman",
          score: 2,
        },
      ],
      ru: [
        { label: "Опыта нет, начну с простых практических задач", score: 0 },
        { label: "Работал со схемами процессов или простыми шаблонами", score: 1 },
        {
          label: "На практике пробовал код/скрипты или инструменты автоматизации",
          score: 2,
        },
      ],
      en: [
        { label: "No experience yet; starting with simple practical tasks", score: 0 },
        { label: "Worked with flow diagrams or basic templates", score: 1 },
        {
          label: "Hands-on experience testing code/scripts or automation tools",
          score: 2,
        },
      ],
    },
  },
];

const assessmentCopy: Record<
  LangKey,
  {
    roadmapLink: string;
    homeLink: string;
    badge: string;
    title: string;
    subtitle: string;
    goalLabel: string;
    goalAiBasics: string;
    goalPythonAi: string;
    goalAutomation: string;
    miniTaskTitle: string;
    miniTaskPrompt: string;
    miniTaskPlaceholder: string;
    miniTaskHint: string;
    unansweredWarning: string;
    detectedLabel: string;
    overrideLabel: string;
    scoreBadge: (score: number, maxScore: number) => string;
    submitButton: string;
  }
> = {
  uz: {
    roadmapLink: "Yo‘l xaritasi",
    homeLink: "Bosh sahifa",
    badge: "Boshlang‘ich daraja diagnostikasi",
    title: "Qisqa amaliy baholash",
    subtitle:
      "Savollarga javob bering va qisqa amaliy topshiriqni bajaring — tizim boshlang‘ich darajangizni aniqlab, mos o‘quv yo‘lini tavsiya qiladi.",
    goalLabel: "Asosiy o‘quv yo‘nalishini tanlang:",
    goalAiBasics: "AI asoslari va so‘rovlar",
    goalPythonAi: "Python + AI ilovalar",
    goalAutomation: "AI avtomatlashtirish",
    miniTaskTitle: "5. Qisqa amaliy topshiriq (1–2 gap)",
    miniTaskPrompt:
      "AI’ga «Menga ish rejasini tuzib ber» deb yozish o‘rniga qanday aniq topshiriq yozgan bo‘lardingiz va javobni qanday tekshirasiz?",
    miniTaskPlaceholder:
      "Masalan: 5 kunlik reja tuz, kontekst — boshlovchi, format — jadval. Faktlarni ishonchli manbadan tekshiraman.",
    miniTaskHint:
      "Qisqa amaliy javob yozsangiz, daraja aniqlashga +1 qo‘shimcha ball qo‘shiladi.",
    unansweredWarning:
      "Iltimos, darajani aniqroq baholash uchun kamida 2 ta savolga javob bering yoki qisqa amaliy topshiriqni yozing.",
    detectedLabel: "Aniqlangan boshlang‘ich daraja:",
    overrideLabel: "Darajani qo‘lda o‘zgartirish (ixtiyoriy):",
    scoreBadge: (score, maxScore) => `Baholash bali: ${score} / ${maxScore}`,
    submitButton: "Yo‘l xaritasiga o‘tish",
  },
  ru: {
    roadmapLink: "Маршрут обучения",
    homeLink: "Главная",
    badge: "Стартовая диагностика уровня",
    title: "Короткая практическая оценка",
    subtitle:
      "Ответьте на вопросы и выполните короткое практическое задание — система определит ваш стартовый уровень и подскажет маршрут.",
    goalLabel: "Выберите основное направление:",
    goalAiBasics: "Основы ИИ и промпты",
    goalPythonAi: "Python + ИИ-приложения",
    goalAutomation: "ИИ-автоматизация",
    miniTaskTitle: "5. Короткое практическое задание (1–2 предложения)",
    miniTaskPrompt:
      "Как бы вы сформулировали чёткий запрос вместо «Составь план работы» и как проверите ответ?",
    miniTaskPlaceholder:
      "Например: составь план на 5 дней, контекст — новичок, формат — таблица. Факты проверю по надёжному источнику.",
    miniTaskHint:
      "Короткий практический ответ добавляет +1 балл к определению уровня.",
    unansweredWarning:
      "Пожалуйста, ответьте минимум на 2 вопроса или напишите короткий практический ответ.",
    detectedLabel: "Определённый стартовый уровень:",
    overrideLabel: "Изменить уровень вручную (необязательно):",
    scoreBadge: (score, maxScore) => `Баллы оценки: ${score} / ${maxScore}`,
    submitButton: "Перейти к маршруту",
  },
  en: {
    roadmapLink: "Roadmap",
    homeLink: "Home",
    badge: "Starting level diagnostic",
    title: "Short practical assessment",
    subtitle:
      "Answer the questions and complete a short practical prompt—the system estimates your starting level and recommends a learning path.",
    goalLabel: "Choose your primary learning track:",
    goalAiBasics: "AI basics & prompts",
    goalPythonAi: "Python + AI apps",
    goalAutomation: "AI automation",
    miniTaskTitle: "5. Short practical check (1–2 sentences)",
    miniTaskPrompt:
      "Instead of «Make a work plan», how would you write a clear prompt and how will you verify the output?",
    miniTaskPlaceholder:
      "For example: create a 5-day plan, context — beginner, format — table. I’ll verify factual claims against a reliable source.",
    miniTaskHint:
      "Writing a brief practical response adds +1 point toward level detection.",
    unansweredWarning:
      "Please answer at least 2 questions or write a brief practical response.",
    detectedLabel: "Detected starting level:",
    overrideLabel: "Adjust level manually (optional):",
    scoreBadge: (score, maxScore) => `Assessment score: ${score} / ${maxScore}`,
    submitButton: "Go to roadmap",
  },
};

function calculateDetectedLevel(totalScore: number): LevelKey {
  if (totalScore >= 6) return "builder";
  if (totalScore >= 3) return "basics";
  return "beginner";
}

function isGoalKey(val: string | null | undefined): val is GoalKey {
  return val === "ai-basics" || val === "python-ai" || val === "automation";
}

function isLevelKey(val: string | null | undefined): val is LevelKey {
  return val === "beginner" || val === "basics" || val === "builder";
}

function isLangKey(val: string | null | undefined): val is LangKey {
  return val === "uz" || val === "ru" || val === "en";
}

function readStoredCompletedModules(): string[] {
  try {
    const raw = window.localStorage.getItem(COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function readStoredCapstoneProjects(): Record<string, unknown> {
  try {
    const raw = window.localStorage.getItem(CAPSTONE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

export default function AssessmentPage() {
  const router = useRouter();
  const [lang, setLang] = useState<LangKey>("uz");
  const [goal, setGoal] = useState<GoalKey>("ai-basics");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [miniTaskText, setMiniTaskText] = useState("");
  const [manualOverride, setManualOverride] = useState<LevelKey | null>(null);
  const [formError, setFormError] = useState("");

  const copy = assessmentCopy[lang];

  const syncAssessmentToCloud = useCallback(
    async (nextGoal: GoalKey, nextLevel: LevelKey, nextLang: LangKey) => {
      const supabase = getSupabaseClient();
      if (!supabase) return;

      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) return;

      await saveCloudProgress(user.id, {
        assessment: { goal: nextGoal, level: nextLevel },
        completedModules: readStoredCompletedModules(),
        capstoneProjects: readStoredCapstoneProjects(),
        lang: nextLang,
      });
    },
    []
  );

  const handleCloudLoaded = useCallback((cloud: CloudProgress) => {
    if (isLangKey(cloud.lang)) {
      setLang(cloud.lang);
    }
    if (isGoalKey(cloud.assessment?.goal)) {
      setGoal(cloud.assessment.goal);
    }
  }, []);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (isLangKey(savedLang)) {
        setLang(savedLang);
      }

      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          goal?: string;
          level?: string;
          answers?: Record<string, number>;
          miniTask?: string;
        };
        if (isGoalKey(parsed.goal)) setGoal(parsed.goal);
        if (parsed.answers && typeof parsed.answers === "object") {
          setAnswers(parsed.answers);
        }
        if (typeof parsed.miniTask === "string") {
          setMiniTaskText(parsed.miniTask);
        }
        if (isLevelKey(parsed.level)) {
          setManualOverride(parsed.level);
        }
      }
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
  }, []);

  const handleSelectLang = (nextLang: LangKey) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_KEY, nextLang);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
  };

  const questionsScore = ASSESSMENT_QUESTIONS.reduce((sum, q) => {
    const chosen = answers[q.id];
    return typeof chosen === "number" ? sum + chosen : sum;
  }, 0);

  const miniTaskBonus = miniTaskText.trim().length >= 25 ? 1 : 0;
  const totalScore = questionsScore + miniTaskBonus;
  const maxScore = ASSESSMENT_QUESTIONS.length * 2 + 1;
  const detectedLevel = calculateDetectedLevel(totalScore);
  const effectiveLevel = manualOverride ?? detectedLevel;
  const answeredCount = Object.keys(answers).length;

  const handlePickOption = (questionId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
    setManualOverride(null);
    if (formError) setFormError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answeredCount < 2 && miniTaskText.trim().length < 25) {
      setFormError(copy.unansweredWarning);
      return;
    }

    const payload = {
      goal,
      level: effectiveLevel,
      score: totalScore,
      maxScore,
      answers,
      miniTask: miniTaskText.trim(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }

    void syncAssessmentToCloud(goal, effectiveLevel, lang);
    router.push(`/roadmap?goal=${goal}&level=${effectiveLevel}`);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link href="/roadmap" className="text-slate-300 hover:text-white">
              {copy.roadmapLink}
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white">
              {copy.homeLink}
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
        <AuthSyncBar onCloudLoaded={handleCloudLoaded} />

        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          {copy.badge}
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-3 leading-relaxed text-slate-400">
          {copy.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          <div>
            <label className="block text-sm font-semibold text-slate-200">
              {copy.goalLabel}
            </label>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(
                [
                  { id: "ai-basics", label: copy.goalAiBasics },
                  { id: "python-ai", label: copy.goalPythonAi },
                  { id: "automation", label: copy.goalAutomation },
                ] as { id: GoalKey; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGoal(item.id)}
                  className={`rounded-xl border p-4 text-left text-sm font-medium transition ${
                    goal === item.id
                      ? "border-indigo-500 bg-indigo-600/20 text-white"
                      : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {ASSESSMENT_QUESTIONS.map((q) => {
              const pickedScore = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    {q.question[lang]}
                  </p>
                  <div className="mt-3 grid gap-2.5">
                    {q.options[lang].map((opt, idx) => {
                      const isSelected =
                        pickedScore === opt.score &&
                        q.options[lang].findIndex(
                          (o) => o.score === pickedScore
                        ) === idx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handlePickOption(q.id, opt.score)}
                          className={`rounded-xl border px-4 py-3 text-left text-xs transition sm:text-sm ${
                            isSelected
                              ? "border-indigo-500 bg-indigo-600/20 text-white"
                              : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <label className="block text-sm font-semibold text-white">
              {copy.miniTaskTitle}
            </label>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {copy.miniTaskPrompt}
            </p>
            <textarea
              rows={3}
              value={miniTaskText}
              onChange={(e) => {
                setMiniTaskText(e.target.value);
                if (formError) setFormError("");
              }}
              placeholder={copy.miniTaskPlaceholder}
              className="mt-3 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <p className="mt-2 text-xs text-slate-400">{copy.miniTaskHint}</p>
          </div>

          <div className="rounded-2xl border border-indigo-500/30 bg-slate-900/80 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                {copy.detectedLabel}
              </span>
              <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-200">
                {copy.scoreBadge(totalScore, maxScore)}
              </span>
            </div>

            <p className="mt-2 text-lg font-bold text-white">
              {levelLabels[effectiveLevel][lang]}
            </p>

            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400">
                {copy.overrideLabel}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {(["beginner", "basics", "builder"] as LevelKey[]).map(
                  (lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setManualOverride(lvl)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        effectiveLevel === lvl
                          ? "border-indigo-500 bg-indigo-600/20 text-white"
                          : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {levelLabels[lvl][lang]}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {formError && (
            <p className="text-sm font-medium text-rose-300">{formError}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-500 sm:w-auto"
          >
            {copy.submitButton}
          </button>
        </form>
      </section>
    </main>
  );
}