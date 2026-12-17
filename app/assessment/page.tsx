"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthSyncBar from "@/components/AuthSyncBar";
import { getSupabaseClient } from "@/lib/supabase";
import { CloudProgress, saveCloudProgress } from "@/lib/sync";
import { GoalKey, LevelKey, levelLabels, roadmaps } from "@/data/courses";
import { LangKey, langLabels, uiDictionaries } from "@/data/i18n";

const STORAGE_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";
const CAPSTONE_KEY = "ai_academy_capstone_v1";
const LANG_KEY = "ai_academy_lang_v1";

function isGoalKey(val: string | null | undefined): val is GoalKey {
  return val === "ai-basics" || val === "python-ai" || val === "automation";
}

function isLevelKey(val: string | null | undefined): val is LevelKey {
  return val === "beginner" || val === "basics" || val === "builder";
}

function isLangKey(val: string | null | undefined): val is LangKey {
  return val === "uz" || val === "ru" || val === "en";
}

function readCompletedFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

function readCapstoneFromStorage(): Record<string, unknown> {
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

const assessmentCopy: Record<
  LangKey,
  {
    title: string;
    subtitle: string;
    goalLabel: string;
    levelLabel: string;
    submitButton: string;
  }
> = {
  uz: {
    title: "Daraja va yo‘nalishni aniqlash",
    subtitle:
      "Sizga eng mos o‘quv yo‘l xaritasini tuzish uchun 2 qisqa qadamni bajaring.",
    goalLabel: "Asosiy maqsadingiz",
    levelLabel: "Hozirgi darajangiz",
    submitButton: "Yo‘limni ko‘rish",
  },
  ru: {
    title: "Определение уровня и цели",
    subtitle:
      "Пройдите 2 коротких шага, чтобы подобрать подходящий маршрут обучения.",
    goalLabel: "Ваша главная цель",
    levelLabel: "Ваш текущий уровень",
    submitButton: "Открыть мой путь",
  },
  en: {
    title: "Level & Goal Check",
    subtitle:
      "Complete 2 quick steps so we can tailor your learning roadmap.",
    goalLabel: "Your primary goal",
    levelLabel: "Your current level",
    submitButton: "Show My Path",
  },
};

export default function AssessmentPage() {
  const router = useRouter();
  const [lang, setLang] = useState<LangKey>("uz");
  const [step, setStep] = useState<1 | 2>(1);
  const [goal, setGoal] = useState<GoalKey>("ai-basics");
  const [level, setLevel] = useState<LevelKey>("beginner");

  const t = uiDictionaries[lang];
  const copy = assessmentCopy[lang];

  const syncToCloud = useCallback(
    async (
      nextGoal: GoalKey,
      nextLevel: LevelKey,
      nextLang: LangKey
    ) => {
      const supabase = getSupabaseClient();
      if (!supabase) return;

      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) return;

      await saveCloudProgress(user.id, {
        assessment: { goal: nextGoal, level: nextLevel },
        completedModules: readCompletedFromStorage(),
        capstoneProjects: readCapstoneFromStorage(),
        lang: nextLang,
      });
    },
    []
  );

  const handleCloudLoaded = useCallback(
    (cloud: CloudProgress) => {
      if (isLangKey(cloud.lang)) {
        setLang(cloud.lang);
      }
      if (isGoalKey(cloud.assessment?.goal)) {
        setGoal(cloud.assessment.goal);
      }
      if (isLevelKey(cloud.assessment?.level)) {
        setLevel(cloud.assessment.level);
      }
    },
    []
  );

  const handleSelectLang = (nextLang: LangKey) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_KEY, nextLang);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
  };

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (isLangKey(savedLang)) {
        setLang(savedLang);
      }

      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { goal?: string; level?: string };
        if (isGoalKey(parsed.goal)) setGoal(parsed.goal);
        if (isLevelKey(parsed.level)) setLevel(parsed.level);
      }
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
  }, []);

  const persistAndGo = () => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ goal, level })
      );
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
    void syncToCloud(goal, level, lang);
    router.push(`/roadmap?goal=${goal}&level=${level}`);
  };

  const handlePrimaryAction = () => {
    if (step === 1) {
      setStep(2);
      return;
    }
    persistAndGo();
  };

  const goalsList: GoalKey[] = ["ai-basics", "python-ai", "automation"];
  const levelsList: LevelKey[] = ["beginner", "basics", "builder"];

  const stepProgressPercent = step === 1 ? 50 : 100;

  return (
    <main className="min-h-screen bg-slate-950 pb-28 text-white">
      <header className="border-b border-slate-800 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <Link href="/" className="text-lg font-bold tracking-tight sm:text-xl">
            AI <span className="text-indigo-400">Academy</span>
          </Link>

          <div className="flex items-center gap-3 text-xs sm:gap-4 sm:text-sm">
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

      <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
        <AuthSyncBar onCloudLoaded={handleCloudLoaded} />

        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-indigo-300">
            {lang === "ru"
              ? `Шаг ${step} из 2`
              : lang === "en"
              ? `Step ${step} of 2`
              : `${step}-qadam / 2`}
          </span>
          <span className="text-slate-400">
            {step === 1
              ? lang === "ru"
                ? "Выберите цель"
                : lang === "en"
                ? "Choose your goal"
                : "Maqsadni tanlang"
              : lang === "ru"
              ? "Выберите уровень"
              : lang === "en"
              ? "Choose your level"
              : "Darajani tanlang"}
          </span>
        </div>

        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-300"
            style={{ width: `${stepProgressPercent}%` }}
          />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold tracking-tight sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {copy.subtitle}
        </p>

        {step === 1 ? (
          <div className="mt-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">
              {copy.goalLabel}
            </p>
            <div className="grid gap-3">
              {goalsList.map((gKey) => {
                const item = roadmaps[gKey];
                const active = goal === gKey;
                return (
                  <button
                    key={gKey}
                    type="button"
                    onClick={() => setGoal(gKey)}
                    className={`min-h-[64px] rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-indigo-400 bg-indigo-950/35 text-white ring-2 ring-indigo-500/30"
                        : "border-slate-800 bg-slate-900/70 text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <p className="text-sm font-bold text-white sm:text-base">
                      {item.title[lang]}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.subtitle[lang]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                {copy.levelLabel}
              </p>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-slate-300 underline hover:text-white"
              >
                {lang === "ru"
                  ? "← Назад к цели"
                  : lang === "en"
                  ? "← Back to goal"
                  : "← Maqsadga qaytish"}
              </button>
            </div>

            <div className="grid gap-3">
              {levelsList.map((lKey) => {
                const active = level === lKey;
                return (
                  <button
                    key={lKey}
                    type="button"
                    onClick={() => setLevel(lKey)}
                    className={`min-h-[56px] rounded-2xl border px-4 py-3.5 text-left text-sm font-bold transition sm:text-base ${
                      active
                        ? "border-indigo-400 bg-indigo-950/35 text-white ring-2 ring-indigo-500/30"
                        : "border-slate-800 bg-slate-900/70 text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    {levelLabels[lKey][lang]}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <div className="sticky bottom-0 z-20 border-t border-slate-800/90 bg-slate-950/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5">
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="h-12 rounded-xl border border-slate-700 bg-slate-900 px-4 text-xs font-bold text-slate-200 transition hover:border-slate-600 hover:text-white"
            >
              ←
            </button>
          )}
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="h-12 flex-1 rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:bg-indigo-500 active:scale-[0.99]"
          >
            {step === 1
              ? lang === "ru"
                ? "Далее"
                : lang === "en"
                ? "Next"
                : "Keyingisi"
              : copy.submitButton}
          </button>
        </div>
      </div>
    </main>
  );
}