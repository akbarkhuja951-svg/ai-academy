"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GoalKey, LevelKey, levelLabels, roadmaps } from "@/data/courses";
import { LangKey, langLabels, uiDictionaries } from "@/data/i18n";

const STORAGE_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";
const CAPSTONE_KEY = "ai_academy_capstone_v1";
const LANG_KEY = "ai_academy_lang_v1";
const QUIZ_ANSWERS_KEY = "ai_academy_quiz_answers_v1";
const STREAK_KEY = "ai_academy_streak_v1";

type SavedCapstone = {
  type?: string;
  title?: string;
  content?: string;
};

function isGoalKey(val: string | null | undefined): val is GoalKey {
  return val === "ai-basics" || val === "python-ai" || val === "automation";
}

function isLevelKey(val: string | null | undefined): val is LevelKey {
  return val === "beginner" || val === "basics" || val === "builder";
}

function isLangKey(val: string | null | undefined): val is LangKey {
  return val === "uz" || val === "ru" || val === "en";
}

export default function ProgressPage() {
  const [lang, setLang] = useState<LangKey>("uz");
  const [goal, setGoal] = useState<GoalKey>("ai-basics");
  const [level, setLevel] = useState<LevelKey>("beginner");
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [streakCount, setStreakCount] = useState<number>(0);
  const [missedCount, setMissedCount] = useState<number>(0);
  const [capstone, setCapstone] = useState<SavedCapstone | null>(null);

  useEffect(() => {
    let activeGoal: GoalKey = "ai-basics";

    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (isLangKey(savedLang)) setLang(savedLang);

      const rawAssess = window.localStorage.getItem(STORAGE_KEY);
      if (rawAssess) {
        const parsed = JSON.parse(rawAssess) as {
          goal?: string;
          level?: string;
        };
        if (isGoalKey(parsed.goal)) {
          activeGoal = parsed.goal;
          setGoal(parsed.goal);
        }
        if (isLevelKey(parsed.level)) setLevel(parsed.level);
      }

      const rawCompleted = window.localStorage.getItem(COMPLETED_KEY);
      if (rawCompleted) {
        const ids = JSON.parse(rawCompleted);
        if (Array.isArray(ids)) {
          setCompletedIds(
            ids.filter((item): item is string => typeof item === "string")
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

      const rawCapstone = window.localStorage.getItem(CAPSTONE_KEY);
      if (rawCapstone) {
        const map = JSON.parse(rawCapstone) as Record<string, SavedCapstone>;
        if (map && map[activeGoal]) {
          setCapstone(map[activeGoal]);
        }
      }

      const rawAnswers = window.localStorage.getItem(QUIZ_ANSWERS_KEY);
      if (rawAnswers) {
        const answers = JSON.parse(rawAnswers) as Record<string, number>;
        const modList = roadmaps[activeGoal].modules;
        let missed = 0;
        modList.forEach((mod, mIdx) => {
          mod.quizzes.forEach((quiz, qIdx) => {
            const chosen = answers[`${activeGoal}-${mIdx}-q${qIdx}`];
            if (typeof chosen === "number" && chosen !== quiz.correctIndex) {
              missed += 1;
            }
          });
        });
        setMissedCount(missed);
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
  const currentRoadmap = roadmaps[goal];
  const completedForGoal = currentRoadmap.modules.filter((_, idx) =>
    completedIds.includes(`${goal}-${idx}`)
  ).length;
  const percent = Math.round(
    (completedForGoal / Math.max(1, currentRoadmap.modules.length)) * 100
  );

  return (
    <main className="min-h-screen bg-slate-950 pb-28 text-white">
      <header className="border-b border-slate-800 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <Link href="/" className="text-lg font-bold tracking-tight sm:text-xl">
            AI <span className="text-indigo-400">Academy</span>
          </Link>

          <div className="flex items-center gap-3 text-xs sm:gap-4 sm:text-sm">
            <Link
              href={`/roadmap?goal=${goal}&level=${level}`}
              className="text-slate-300 transition hover:text-white"
            >
              {lang === "ru" ? "Мой путь" : lang === "en" ? "My Path" : "Yo‘lim"}
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white">
              {t.homeLink}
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
        <span className="inline-block rounded-full border border-indigo-500/35 bg-indigo-500/15 px-3.5 py-1 text-xs font-semibold text-indigo-200">
          {lang === "ru" ? "Прогресс" : lang === "en" ? "Progress" : "Natijalar"}
        </span>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
          {currentRoadmap.title[lang]}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {t.levelPrefix}{" "}
          <strong className="text-slate-200">{levelLabels[level][lang]}</strong>
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-xs text-slate-400">
              {lang === "ru"
                ? "Серия занятий"
                : lang === "en"
                ? "Daily Streak"
                : "Kunlik zanjir"}
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-amber-300">
              🔥 {streakCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-xs text-slate-400">
              {lang === "ru"
                ? "Пройдено модулей"
                : lang === "en"
                ? "Modules Completed"
                : "Bajarilgan modullar"}
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-indigo-300">
              {completedForGoal} / {currentRoadmap.modules.length} ({percent}%)
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-xs text-slate-400">
              {lang === "ru"
                ? "Вопросов на повторение"
                : lang === "en"
                ? "Review Queue"
                : "Xato savollar"}
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-rose-300">
              {missedCount}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <h2 className="text-base font-bold text-white sm:text-lg">
            {lang === "ru"
              ? "Статус модулей"
              : lang === "en"
              ? "Modules Breakdown"
              : "Modullar holati"}
          </h2>
          <div className="mt-3 space-y-2">
            {currentRoadmap.modules.map((mod, idx) => {
              const done = completedIds.includes(`${goal}-${idx}`);
              return (
                <div
                  key={`${goal}-status-${mod.stepNumber}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-slate-950/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-slate-200">
                    {mod.stepNumber}. {mod.name[lang]}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      done
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {done
                      ? lang === "ru"
                        ? "Готово"
                        : lang === "en"
                        ? "Done"
                        : "Bajarildi"
                      : lang === "ru"
                      ? "В процессе"
                      : lang === "en"
                      ? "Pending"
                      : "Kutilmoqda"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <h2 className="text-base font-bold text-white sm:text-lg">
            {t.capstoneTitle}
          </h2>
          {capstone?.title || capstone?.content ? (
            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
              {capstone.title && (
                <p className="text-sm font-bold text-indigo-200">
                  {capstone.title}
                </p>
              )}
              {capstone.content && (
                <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-300">
                  {capstone.content}
                </p>
              )}
            </div>
          ) : (
            <p className="mt-2 text-xs text-slate-400">
              {lang === "ru"
                ? "Итоговый мини-проект ещё не сохранён. Заполните его на странице пути."
                : lang === "en"
                ? "No capstone mini-project saved yet. Complete it on your path page."
                : "Yakuniy mini-loyiha hali saqlanmagan. Uni yo‘l sahifasida to‘ldiring."}
            </p>
          )}
        </div>
      </section>

      <div className="sticky bottom-0 z-20 border-t border-slate-800/90 bg-slate-950/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="mx-auto max-w-4xl">
          <Link
            href={`/roadmap?goal=${goal}&level=${level}`}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:bg-indigo-500 active:scale-[0.99]"
          >
            {lang === "ru"
              ? "Продолжить обучение"
              : lang === "en"
              ? "Continue Learning"
              : "O‘qishni davom ettirish"}
          </Link>
        </div>
      </div>
    </main>
  );
}