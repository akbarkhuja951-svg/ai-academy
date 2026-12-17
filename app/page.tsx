"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GoalKey, LevelKey, levelLabels, roadmaps } from "@/data/courses";
import { LangKey, langLabels, uiDictionaries } from "@/data/i18n";

const STORAGE_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";
const LANG_KEY = "ai_academy_lang_v1";
const STREAK_KEY = "ai_academy_streak_v1";

function isGoalKey(val: string | null | undefined): val is GoalKey {
  return val === "ai-basics" || val === "python-ai" || val === "automation";
}

function isLevelKey(val: string | null | undefined): val is LevelKey {
  return val === "beginner" || val === "basics" || val === "builder";
}

function isLangKey(val: string | null | undefined): val is LangKey {
  return val === "uz" || val === "ru" || val === "en";
}

const homeCopy: Record<
  LangKey,
  {
    badge: string;
    title: string;
    subtitle: string;
    primaryNew: string;
    primaryReturning: string;
    secondaryCta: string;
    myPath: string;
    currentProgress: string;
  }
> = {
  uz: {
    badge: "AI Academy • Amaliy O‘quv Platformasi",
    title: "Sun’iy intellektni amaliy loyihalar bilan o‘rganing",
    subtitle:
      "Darajangiz va maqsadingizga mos yo‘l xaritasi, qadam-baqadam mashqlar, testlar va AI Tutor yordamida tez natijaga chiqing.",
    primaryNew: "Darajani aniqlash",
    primaryReturning: "Yo‘limni davom ettirish",
    secondaryCta: "Darajani qayta aniqlash",
    myPath: "Yo‘lim",
    currentProgress: "Joriy holat",
  },
  ru: {
    badge: "AI Academy • Практическая платформа обучения",
    title: "Изучайте ИИ на практических проектах",
    subtitle:
      "Персональный маршрут под вашу цель и уровень, пошаговые упражнения, тесты и AI Tutor для уверенного прогресса.",
    primaryNew: "Пройти диагностику",
    primaryReturning: "Продолжить мой путь",
    secondaryCta: "Изменить цель или уровень",
    myPath: "Мой путь",
    currentProgress: "Текущий прогресс",
  },
  en: {
    badge: "AI Academy • Hands-On Learning Platform",
    title: "Learn AI with Practical Projects",
    subtitle:
      "Get a tailored roadmap for your goal and level, step-by-step exercises, quizzes, and an AI Tutor to build real skills.",
    primaryNew: "Take Level Check",
    primaryReturning: "Continue My Path",
    secondaryCta: "Retake Level Check",
    myPath: "My Path",
    currentProgress: "Current Progress",
  },
};

export default function HomePage() {
  const [lang, setLang] = useState<LangKey>("uz");
  const [savedGoal, setSavedGoal] = useState<GoalKey | null>(null);
  const [savedLevel, setSavedLevel] = useState<LevelKey | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [streakCount, setStreakCount] = useState<number>(0);

  useEffect(() => {
    try {
      const l = window.localStorage.getItem(LANG_KEY);
      if (isLangKey(l)) setLang(l);

      const rawAssess = window.localStorage.getItem(STORAGE_KEY);
      if (rawAssess) {
        const parsed = JSON.parse(rawAssess) as {
          goal?: string;
          level?: string;
        };
        if (isGoalKey(parsed.goal)) setSavedGoal(parsed.goal);
        if (isLevelKey(parsed.level)) setSavedLevel(parsed.level);
      }

      const rawCompleted = window.localStorage.getItem(COMPLETED_KEY);
      if (rawCompleted) {
        const arr = JSON.parse(rawCompleted);
        if (Array.isArray(arr)) {
          setCompletedIds(
            arr.filter((item): item is string => typeof item === "string")
          );
        }
      }

      const rawStreak = window.localStorage.getItem(STREAK_KEY);
      if (rawStreak) {
        const parsedStreak = JSON.parse(rawStreak) as { count?: number };
        if (typeof parsedStreak.count === "number" && parsedStreak.count > 0) {
          setStreakCount(parsedStreak.count);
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

  const t = uiDictionaries[lang];
  const copy = homeCopy[lang];
  const hasReturningUser = Boolean(savedGoal || completedIds.length > 0);
  const activeGoal: GoalKey = savedGoal || "ai-basics";
  const activeLevel: LevelKey = savedLevel || "beginner";
  const activeRoadmap = roadmaps[activeGoal];

  const completedForGoal = activeRoadmap.modules.filter((_, idx) =>
    completedIds.includes(`${activeGoal}-${idx}`)
  ).length;
  const progressPercent = Math.round(
    (completedForGoal / Math.max(1, activeRoadmap.modules.length)) * 100
  );

  const primaryHref = hasReturningUser
    ? `/roadmap?goal=${activeGoal}&level=${activeLevel}`
    : "/assessment";

  const primaryLabel = hasReturningUser
    ? copy.primaryReturning
    : copy.primaryNew;

  const goalsList: GoalKey[] = ["ai-basics", "python-ai", "automation"];

  return (
    <main className="min-h-screen bg-slate-950 pb-28 text-white">
      <header className="border-b border-slate-800 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <Link href="/" className="text-lg font-bold tracking-tight sm:text-xl">
            AI <span className="text-indigo-400">Academy</span>
          </Link>

          <div className="flex items-center gap-3 text-xs sm:gap-4 sm:text-sm">
            <Link
              href="/roadmap"
              className="text-slate-300 transition hover:text-white"
            >
              {copy.myPath}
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

      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <span className="inline-block rounded-full border border-indigo-500/35 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300">
          {copy.badge}
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {copy.subtitle}
        </p>

        {hasReturningUser && (
          <div className="mt-6 rounded-2xl border border-indigo-500/45 bg-slate-900/90 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                {copy.currentProgress}
              </span>
              {streakCount > 0 && (
                <span className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-200">
                  🔥 {streakCount}{" "}
                  {lang === "ru"
                    ? "дн."
                    : lang === "en"
                    ? "days"
                    : "kun"}
                </span>
              )}
            </div>

            <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">
              {activeRoadmap.title[lang]}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {t.levelPrefix}{" "}
              <strong className="text-slate-200">
                {levelLabels[activeLevel][lang]}
              </strong>{" "}
              • {completedForGoal} / {activeRoadmap.modules.length}{" "}
              {t.modulesUnit} ({progressPercent}%)
            </p>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {goalsList.map((gKey) => {
            const item = roadmaps[gKey];
            const isSelected = hasReturningUser && activeGoal === gKey;
            return (
              <Link
                key={gKey}
                href={`/roadmap?goal=${gKey}&level=${activeLevel}`}
                className={`rounded-2xl border p-4 transition ${
                  isSelected
                    ? "border-indigo-400/70 bg-indigo-950/25"
                    : "border-slate-800 bg-slate-900/65 hover:border-slate-700"
                }`}
              >
                <p className="text-sm font-bold text-white">{item.title[lang]}</p>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {item.subtitle[lang]}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <Link
            href="/assessment"
            className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 font-semibold text-slate-200 transition hover:border-slate-700 hover:text-white"
          >
            {copy.secondaryCta}
          </Link>
        </div>
      </section>

      <div className="sticky bottom-0 z-20 border-t border-slate-800/90 bg-slate-950/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="mx-auto max-w-4xl">
          <Link
            href={primaryHref}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:bg-indigo-500 active:scale-[0.99]"
          >
            {primaryLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}