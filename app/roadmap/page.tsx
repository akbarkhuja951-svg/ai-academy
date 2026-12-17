"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import AuthSyncBar from "@/components/AuthSyncBar";
import { getSupabaseClient } from "@/lib/supabase";
import { CloudProgress, saveCloudProgress } from "@/lib/sync";
import {
  capstoneTemplates,
  GoalKey,
  LevelKey,
  levelLabels,
  ProjectType,
  QuizItem,
  roadmaps,
} from "@/data/courses";
import { LangKey, langLabels, uiDictionaries } from "@/data/i18n";

const STORAGE_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";
const CAPSTONE_KEY = "ai_academy_capstone_v1";
const LANG_KEY = "ai_academy_lang_v1";
const QUIZ_ANSWERS_KEY = "ai_academy_quiz_answers_v1";

function isGoalKey(val: string | null | undefined): val is GoalKey {
  return val === "ai-basics" || val === "python-ai" || val === "automation";
}

function isLevelKey(val: string | null | undefined): val is LevelKey {
  return val === "beginner" || val === "basics" || val === "builder";
}

function isLangKey(val: string | null | undefined): val is LangKey {
  return val === "uz" || val === "ru" || val === "en";
}

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        const id = parsed.pathname.replace("/embed/", "");
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

function readCapstoneMap(): Record<string, unknown> {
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

function readQuizAnswersMap(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(QUIZ_ANSWERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};

    const clean: Record<string, number> = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([key, val]) => {
      if (typeof val === "number" && Number.isInteger(val) && val >= 0) {
        clean[key] = val;
      }
    });
    return clean;
  } catch {
    return {};
  }
}

function writeQuizAnswersMap(answers: Record<string, number>) {
  try {
    window.localStorage.setItem(QUIZ_ANSWERS_KEY, JSON.stringify(answers));
  } catch {
    // xato bo'lsa jim o'tkazib yuboramiz
  }
}

function getRequiredCorrectCount(totalQuestions: number): number {
  if (totalQuestions <= 0) return 0;
  return Math.max(1, Math.ceil(totalQuestions * 0.7));
}

function countCorrectAnswers(
  moduleKey: string,
  quizzes: QuizItem[],
  answers: Record<string, number>
): number {
  let correct = 0;
  quizzes.forEach((quiz, qIdx) => {
    const answerKey = `${moduleKey}-q${qIdx}`;
    if (answers[answerKey] === quiz.correctIndex) {
      correct += 1;
    }
  });
  return correct;
}

function countAnsweredQuestions(
  moduleKey: string,
  quizzes: QuizItem[],
  answers: Record<string, number>
): number {
  let answered = 0;
  quizzes.forEach((_, qIdx) => {
    const answerKey = `${moduleKey}-q${qIdx}`;
    if (typeof answers[answerKey] === "number") {
      answered += 1;
    }
  });
  return answered;
}

const extraLabels: Record<
  LangKey,
  {
    comparisonTitle: string;
    selfCheckTitle: string;
    videoTitle: string;
    videoPlaceholder: string;
    tutorBadge: string;
    tutorTitle: string;
    tutorSubtitle: string;
    tutorModuleContext: (title: string) => string;
    tutorPlaceholder: string;
    tutorAskButton: string;
    tutorThinking: string;
    tutorLabel: string;
    tutorEmptyError: string;
    passCriteriaNote: (required: number, total: number) => string;
    scoreStatus: (correct: number, total: number, passed: boolean) => string;
    retryQuizButton: string;
    nextStepPassedAllAnswered: (hasNextModule: boolean) => string;
    nextStepPartialAnswered: (
      answered: number,
      total: number,
      neededMore: number
    ) => string;
    nextStepAllAnsweredNotPassed: (neededMore: number) => string;
    nextStepNotStarted: (required: number, total: number) => string;
  }
> = {
  uz: {
    comparisonTitle: "So‘rovni solishtirish (yomon vs yaxshilangan)",
    selfCheckTitle: "O‘zini tekshirish mezoni",
    videoTitle: "Video dars",
    videoPlaceholder:
      "Ushbu modul uchun video dars havolasi tez orada qo‘shiladi.",
    tutorBadge: "AI Tutor (Server)",
    tutorTitle: "Dars bo‘yicha savol-javob",
    tutorSubtitle:
      "Tushunmagan joyingizni so‘rang yoki so‘rovingizni yaxshilash bo‘yicha maslahat oling. Maxfiy ma’lumot kiritmang.",
    tutorModuleContext: (title) => `Joriy modul: ${title}`,
    tutorPlaceholder:
      "Masalan: «Nima uchun rol berish sehrli usul emas, misol bilan tushuntir?»",
    tutorAskButton: "Savol berish",
    tutorThinking: "Javob tayyorlanmoqda...",
    tutorLabel: "AI Tutor javobi",
    tutorEmptyError: "Iltimos, avval savol yozing.",
    passCriteriaNote: (required, total) =>
      `Modul testidan o‘tish mezoni: ${total} ta savoldan kamida ${required} tasiga to‘g‘ri javob berish (javoblar avtomatik saqlanadi).`,
    scoreStatus: (correct, total, passed) =>
      `Natija: ${correct} / ${total} to‘g‘ri — ${
        passed ? "O‘tish mezoni bajarildi" : "Davom eting"
      }`,
    retryQuizButton: "Javoblarni tozalash / qayta urinish",
    nextStepPassedAllAnswered: (hasNextModule) =>
      hasNextModule
        ? "Keyingi qadam: O‘tish mezonini bajardingiz! Endi amaliy mashqni sinab ko‘ring va keyingi modulga o‘ting."
        : "Keyingi qadam: O‘tish mezonini bajardingiz! Endi quyidagi yakuniy mini-loyihani (haftalik reja yoki promptlar to‘plami) to‘ldiring.",
    nextStepPartialAnswered: (answered, total, neededMore) =>
      neededMore > 0
        ? `Keyingi qadam: ${total} ta savoldan ${answered} tasiga javob berdingiz. Yana kamida ${neededMore} ta to‘g‘ri javob bilan o‘tish mezoniga yetasiz.`
        : `Keyingi qadam: ${total} ta savoldan ${answered} tasiga javob berdingiz. Qolgan savollarni ham ko‘rib chiqing.`,
    nextStepAllAnsweredNotPassed: (neededMore) =>
      `Keyingi qadam: Hozircha o‘tish mezoniga yana ${neededMore} ta to‘g‘ri javob yetishmayapti. Qizil/sariq izohlarni o‘qing va «Javoblarni tozalash / qayta urinish» tugmasi bilan testni qayta ishlang.`,
    nextStepNotStarted: (required, total) =>
      `Keyingi qadam: Quyidagi ${total} ta savolni belgilang (kamida ${required} ta to‘g‘ri javob kerak). Tanlagan javoblaringiz saqlab boriladi.`,
  },
  ru: {
    comparisonTitle: "Сравнение запросов (слабый vs улучшенный)",
    selfCheckTitle: "Критерии самопроверки",
    videoTitle: "Видеоурок",
    videoPlaceholder:
      "Ссылка на видеоурок для этого модуля скоро будет добавлена.",
    tutorBadge: "AI Tutor (Сервер)",
    tutorTitle: "Вопросы и подсказки по уроку",
    tutorSubtitle:
      "Спросите о непонятном моменте или попросите улучшить формулировку запроса. Не вводите конфиденциальные данные.",
    tutorModuleContext: (title) => `Текущий модуль: ${title}`,
    tutorPlaceholder:
      "Например: «Объясни на примере, почему роль — это контекст, а не магия?»",
    tutorAskButton: "Спросить",
    tutorThinking: "Готовлю ответ...",
    tutorLabel: "Ответ AI Tutor",
    tutorEmptyError: "Пожалуйста, сначала напишите вопрос.",
    passCriteriaNote: (required, total) =>
      `Критерий прохождения теста модуля: минимум ${required} из ${total} правильных ответов (ответы сохраняются автоматически).`,
    scoreStatus: (correct, total, passed) =>
      `Результат: ${correct} / ${total} верно — ${
        passed ? "Критерий выполнен" : "Продолжайте"
      }`,
    retryQuizButton: "Очистить ответы / пройти заново",
    nextStepPassedAllAnswered: (hasNextModule) =>
      hasNextModule
        ? "Следующий шаг: Критерий выполнен! Попробуйте практическое упражнение и переходите к следующему модулю."
        : "Следующий шаг: Критерий выполнен! Теперь заполните итоговый мини-проект (недельный план или набор промптов) ниже.",
    nextStepPartialAnswered: (answered, total, neededMore) =>
      neededMore > 0
        ? `Следующий шаг: Вы ответили на ${answered} из ${total} вопросов. Нужно ещё минимум ${neededMore} верных ответов для прохождения.`
        : `Следующий шаг: Вы ответили на ${answered} из ${total} вопросов. Проверьте оставшиеся вопросы.`,
    nextStepAllAnsweredNotPassed: (neededMore) =>
      `Следующий шаг: До порога прохождения не хватает ещё ${neededMore} верных ответов. Прочитайте пояснения и нажмите «Очистить ответы / пройти заново».`,
    nextStepNotStarted: (required, total) =>
      `Следующий шаг: Ответьте на ${total} вопросов ниже (нужно минимум ${required} верных). Ваши ответы сохраняются.`,
  },
  en: {
    comparisonTitle: "Prompt comparison (weak vs improved)",
    selfCheckTitle: "Self-check criteria",
    videoTitle: "Video lesson",
    videoPlaceholder:
      "A video lesson link for this module will be added soon.",
    tutorBadge: "AI Tutor (Server)",
    tutorTitle: "Lesson Q&A and guidance",
    tutorSubtitle:
      "Ask about anything unclear or get help refining a prompt. Do not enter sensitive data.",
    tutorModuleContext: (title) => `Current module: ${title}`,
    tutorPlaceholder:
      "For example: «Why is setting a role extra context rather than magic? Give an example.»",
    tutorAskButton: "Ask tutor",
    tutorThinking: "Preparing response...",
    tutorLabel: "AI Tutor reply",
    tutorEmptyError: "Please enter a question first.",
    passCriteriaNote: (required, total) =>
      `Module quiz pass threshold: at least ${required} of ${total} correct answers (answers are saved automatically).`,
    scoreStatus: (correct, total, passed) =>
      `Score: ${correct} / ${total} correct — ${
        passed ? "Threshold met" : "Keep going"
      }`,
    retryQuizButton: "Clear answers / try again",
    nextStepPassedAllAnswered: (hasNextModule) =>
      hasNextModule
        ? "Next step: You met the pass threshold! Try the practice exercise and move on to the next module."
        : "Next step: You met the pass threshold! Now complete the capstone mini-project (weekly plan or prompt pack) below.",
    nextStepPartialAnswered: (answered, total, neededMore) =>
      neededMore > 0
        ? `Next step: You answered ${answered} of ${total} questions. You need at least ${neededMore} more correct answer(s) to pass.`
        : `Next step: You answered ${answered} of ${total} questions. Review the remaining questions as well.`,
    nextStepAllAnsweredNotPassed: (neededMore) =>
      `Next step: You need ${neededMore} more correct answer(s) to reach the pass threshold. Read the explanations and click «Clear answers / try again» to retry.`,
    nextStepNotStarted: (required, total) =>
      `Next step: Answer the ${total} questions below (at least ${required} correct needed). Your selected answers are saved.`,
  },
};

function RoadmapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawGoal = searchParams.get("goal");
  const rawLevel = searchParams.get("level");

  const [lang, setLang] = useState<LangKey>("uz");
  const [goal, setGoal] = useState<GoalKey>(
    isGoalKey(rawGoal) ? rawGoal : "ai-basics"
  );
  const [level, setLevel] = useState<LevelKey>(
    isLevelKey(rawLevel) ? rawLevel : "beginner"
  );
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [openExerciseIdx, setOpenExerciseIdx] = useState<number | null>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );

  const [tutorQuestion, setTutorQuestion] = useState("");
  const [tutorReply, setTutorReply] = useState("");
  const [tutorError, setTutorError] = useState("");
  const [tutorLoading, setTutorLoading] = useState(false);

  const [projectType, setProjectType] = useState<ProjectType>("weekly-plan");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectContent, setProjectContent] = useState("");
  const [projectSaved, setProjectSaved] = useState(false);
  const [projectCopied, setProjectCopied] = useState(false);

  const t = uiDictionaries[lang];
  const extra = extraLabels[lang];

  const syncSnapshotToCloud = useCallback(
    async (overrides?: {
      assessment?: { goal?: string; level?: string } | null;
      goal?: GoalKey;
      level?: LevelKey;
      completedModules?: string[];
      capstoneProjects?: Record<string, unknown>;
      lang?: LangKey;
    }) => {
      const supabase = getSupabaseClient();
      if (!supabase) return;

      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) return;

      const nextGoal = overrides?.goal ?? goal;
      const nextLevel = overrides?.level ?? level;
      const nextAssessment =
        overrides && "assessment" in overrides
          ? (overrides.assessment ?? null)
          : { goal: nextGoal, level: nextLevel };
      const nextCompleted = overrides?.completedModules ?? completedIds;
      const nextCapstone = overrides?.capstoneProjects ?? readCapstoneMap();
      const nextLang = overrides?.lang ?? lang;

      await saveCloudProgress(user.id, {
        assessment: nextAssessment,
        completedModules: nextCompleted,
        capstoneProjects: nextCapstone,
        lang: nextLang,
      });
    },
    [goal, level, completedIds, lang]
  );

  const applyCapstoneForGoal = useCallback(
    (targetGoal: GoalKey, allProjects: Record<string, unknown>) => {
      const savedForGoal = allProjects[targetGoal] as
        | { type?: ProjectType; title?: string; content?: string }
        | undefined;
      if (savedForGoal) {
        setProjectType(
          savedForGoal.type === "prompt-pack" ? "prompt-pack" : "weekly-plan"
        );
        setProjectTitle(savedForGoal.title || "");
        setProjectContent(savedForGoal.content || "");
      } else {
        setProjectType("weekly-plan");
        setProjectTitle("");
        setProjectContent("");
      }
    },
    []
  );

  const handleCloudLoaded = useCallback(
    (cloud: CloudProgress) => {
      if (isLangKey(cloud.lang)) {
        setLang(cloud.lang);
      }
      const nextGoal = isGoalKey(cloud.assessment?.goal)
        ? cloud.assessment.goal
        : goal;
      const nextLevel = isLevelKey(cloud.assessment?.level)
        ? cloud.assessment.level
        : level;

      if (isGoalKey(cloud.assessment?.goal)) {
        setGoal(cloud.assessment.goal);
      }
      if (isLevelKey(cloud.assessment?.level)) {
        setLevel(cloud.assessment.level);
      }
      setCompletedIds(cloud.completedModules);
      applyCapstoneForGoal(nextGoal, cloud.capstoneProjects);

      if (
        (isGoalKey(cloud.assessment?.goal) ||
          isLevelKey(cloud.assessment?.level)) &&
        !rawGoal &&
        !rawLevel
      ) {
        router.replace(`/roadmap?goal=${nextGoal}&level=${nextLevel}`);
      }
    },
    [goal, level, rawGoal, rawLevel, router, applyCapstoneForGoal]
  );

  const saveCompletedToStorage = useCallback(
    (nextIds: string[]) => {
      try {
        window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(nextIds));
      } catch {
        // xato bo'lsa jim o'tkazib yuboramiz
      }
      void syncSnapshotToCloud({ completedModules: nextIds });
    },
    [syncSnapshotToCloud]
  );

  const handleSelectLang = (nextLang: LangKey) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_KEY, nextLang);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
    void syncSnapshotToCloud({ lang: nextLang });
  };

  useEffect(() => {
    let savedGoal: GoalKey | null = null;
    let savedLevel: LevelKey | null = null;

    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (isLangKey(savedLang)) {
        setLang(savedLang);
      }

      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { goal?: string; level?: string };
        if (isGoalKey(parsed.goal)) savedGoal = parsed.goal;
        if (isLevelKey(parsed.level)) savedLevel = parsed.level;
      }

      const savedCompleted = window.localStorage.getItem(COMPLETED_KEY);
      if (savedCompleted) {
        const parsedIds = JSON.parse(savedCompleted);
        if (Array.isArray(parsedIds)) {
          setCompletedIds(
            parsedIds.filter((item): item is string => typeof item === "string")
          );
        }
      }

      setSelectedAnswers(readQuizAnswersMap());
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }

    if (isGoalKey(rawGoal)) {
      setGoal(rawGoal);
    } else if (savedGoal) {
      setGoal(savedGoal);
    }

    if (isLevelKey(rawLevel)) {
      setLevel(rawLevel);
    } else if (savedLevel) {
      setLevel(savedLevel);
    }
  }, [rawGoal, rawLevel]);

  useEffect(() => {
    applyCapstoneForGoal(goal, readCapstoneMap());
  }, [goal, applyCapstoneForGoal]);

  const current = roadmaps[goal];
  const activeModule =
    openExerciseIdx !== null && current.modules[openExerciseIdx]
      ? current.modules[openExerciseIdx]
      : current.modules[0];

  const handleAskTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tutorQuestion.trim();
    if (!trimmed) {
      setTutorError(extra.tutorEmptyError);
      return;
    }

    setTutorError("");
    setTutorLoading(true);

    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lang,
          moduleTitle: activeModule?.name[lang] || current.title[lang],
          moduleObjective: activeModule?.objective[lang] || "",
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok) {
        setTutorError(data.error || "Xatolik yuz berdi.");
      } else {
        setTutorReply(data.reply || "");
      }
    } catch {
      setTutorError("Server bilan bog‘lanishda xatolik yuz berdi.");
    } finally {
      setTutorLoading(false);
    }
  };

  const toggleModule = (moduleKey: string) => {
    setCompletedIds((prev) => {
      const exists = prev.includes(moduleKey);
      const next = exists
        ? prev.filter((item) => item !== moduleKey)
        : [...prev, moduleKey];

      saveCompletedToStorage(next);
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
    setSelectedAnswers({});
    setProjectTitle("");
    setProjectContent("");
    try {
      window.localStorage.removeItem(COMPLETED_KEY);
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(CAPSTONE_KEY);
      window.localStorage.removeItem(QUIZ_ANSWERS_KEY);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
    void syncSnapshotToCloud({
      assessment: null,
      completedModules: [],
      capstoneProjects: {},
    });
    router.push("/assessment");
  };

  const handleCopyPrompt = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // clipboard ruxsati bo'lmasa jim o'tkazib yuboramiz
    }
  };

  const handleSelectAnswer = (
    moduleKey: string,
    qIdx: number,
    optionIdx: number,
    quizzes: QuizItem[]
  ) => {
    const answerKey = `${moduleKey}-q${qIdx}`;
    const updatedAnswers = {
      ...selectedAnswers,
      [answerKey]: optionIdx,
    };
    setSelectedAnswers(updatedAnswers);
    writeQuizAnswersMap(updatedAnswers);

    const correctCount = countCorrectAnswers(moduleKey, quizzes, updatedAnswers);
    const requiredCount = getRequiredCorrectCount(quizzes.length);

    if (correctCount >= requiredCount && !completedIds.includes(moduleKey)) {
      const nextCompleted = [...completedIds, moduleKey];
      setCompletedIds(nextCompleted);
      saveCompletedToStorage(nextCompleted);
    }
  };

  const handleRetryModuleQuiz = (moduleKey: string, quizzes: QuizItem[]) => {
    const nextAnswers = { ...selectedAnswers };
    quizzes.forEach((_, qIdx) => {
      delete nextAnswers[`${moduleKey}-q${qIdx}`];
    });
    setSelectedAnswers(nextAnswers);
    writeQuizAnswersMap(nextAnswers);
  };

  const handleLoadTemplate = () => {
    setProjectTitle(
      projectType === "weekly-plan"
        ? `${current.title[lang]} — ${t.weeklyPlanTab}`
        : `${current.title[lang]} — ${t.promptPackTab}`
    );
    setProjectContent(capstoneTemplates[goal][projectType][lang]);
    setProjectSaved(false);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = readCapstoneMap();
    existing[goal] = {
      type: projectType,
      title: projectTitle.trim(),
      content: projectContent.trim(),
    };
    try {
      window.localStorage.setItem(CAPSTONE_KEY, JSON.stringify(existing));
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
    setProjectSaved(true);
    setTimeout(() => setProjectSaved(false), 2500);
    void syncSnapshotToCloud({ capstoneProjects: existing });
  };

  const handleCopyProject = async () => {
    const fullText = `${projectTitle ? projectTitle + "\n\n" : ""}${projectContent}`;
    if (!fullText.trim()) return;
    try {
      await navigator.clipboard.writeText(fullText);
      setProjectCopied(true);
      setTimeout(() => setProjectCopied(false), 1800);
    } catch {
      // clipboard ruxsati bo'lmasa jim o'tkazib yuboramiz
    }
  };

  const currentCompletedCount = current.modules.filter((_, idx) =>
    completedIds.includes(`${goal}-${idx}`)
  ).length;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link href="/assessment" className="text-slate-300 hover:text-white">
              {t.assessmentLink}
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

      <section className="mx-auto max-w-4xl px-6 py-14">
        <AuthSyncBar onCloudLoaded={handleCloudLoaded} />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
            {t.badge}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link
              href="/assessment"
              className="text-indigo-300 transition hover:text-indigo-200"
            >
              {t.reassessLink}
            </Link>
            <button
              type="button"
              onClick={handleResetProgress}
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
            >
              {t.resetButton}
            </button>
          </div>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {current.title[lang]}
        </h1>
        <p className="mt-3 leading-relaxed text-slate-400">
          {current.subtitle[lang]}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="inline-block rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs text-slate-300">
            {t.levelPrefix}{" "}
            <span className="font-semibold text-white">
              {levelLabels[level][lang]}
            </span>
          </div>
          <div className="inline-block rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-indigo-200">
            {t.completedPrefix} {currentCompletedCount} / {current.modules.length}{" "}
            {t.modulesUnit}
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          {current.modules.map((mod, idx) => {
            const moduleKey = `${goal}-${idx}`;
            const isDone = completedIds.includes(moduleKey);
            const isExerciseOpen = openExerciseIdx === idx;
            const totalQuestions = mod.quizzes.length;
            const requiredCorrect = getRequiredCorrectCount(totalQuestions);
            const correctCount = countCorrectAnswers(
              moduleKey,
              mod.quizzes,
              selectedAnswers
            );
            const answeredCount = countAnsweredQuestions(
              moduleKey,
              mod.quizzes,
              selectedAnswers
            );
            const passedThreshold = correctCount >= requiredCorrect;
            const hasNextModule = idx < current.modules.length - 1;
            const neededMore = Math.max(0, requiredCorrect - correctCount);
            const embedUrl = getYouTubeEmbedUrl(mod.videoUrl);

            let nextStepMessage = extra.nextStepNotStarted(
              requiredCorrect,
              totalQuestions
            );
            if (passedThreshold) {
              nextStepMessage = extra.nextStepPassedAllAnswered(hasNextModule);
            } else if (answeredCount >= totalQuestions && totalQuestions > 0) {
              nextStepMessage = extra.nextStepAllAnsweredNotPassed(neededMore);
            } else if (answeredCount > 0) {
              nextStepMessage = extra.nextStepPartialAnswered(
                answeredCount,
                totalQuestions,
                neededMore
              );
            }

            return (
              <div
                key={`${goal}-${mod.stepNumber}`}
                className={`rounded-2xl border p-6 transition ${
                  isDone
                    ? "border-emerald-500/40 bg-emerald-950/20"
                    : "border-slate-800 bg-slate-900/60 hover:border-slate-700"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isDone ? "text-emerald-400" : "text-indigo-400"
                    }`}
                  >
                    {mod.stepNumber}-{t.modulePrefix}{" "}
                    {isDone ? t.completedBadge : ""}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenExerciseIdx(isExerciseOpen ? null : idx)
                      }
                      className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
                    >
                      {isExerciseOpen
                        ? t.closeDetailsButton
                        : t.openDetailsButton}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleModule(moduleKey)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                        isDone
                          ? "bg-emerald-600 text-white hover:bg-emerald-500"
                          : "border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-indigo-500 hover:text-white"
                      }`}
                    >
                      {isDone ? t.markedCompletedButton : t.markCompletedButton}
                    </button>
                  </div>
                </div>

                <h2 className="mt-2 text-xl font-bold text-white">
                  {mod.name[lang]}
                </h2>
                <p className="mt-2 rounded-lg border border-slate-800/80 bg-slate-950/50 px-3.5 py-2 text-xs leading-relaxed text-indigo-200 sm:text-sm">
                  <strong>{t.objectiveLabel}</strong> {mod.objective[lang]}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  <strong>{t.lessonLabel}</strong> {mod.lesson[lang]}
                </p>

                <div className="mt-3 grid gap-2 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5 text-xs sm:grid-cols-2">
                  <div className="rounded-lg border border-rose-500/20 bg-rose-950/15 p-3 text-rose-200">
                    {mod.badVsGoodPrompt.bad[lang]}
                  </div>
                  <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/15 p-3 text-emerald-200">
                    {mod.badVsGoodPrompt.good[lang]}
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  <strong>{t.exampleLabel}</strong> {mod.example[lang]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  <strong>{t.practiceLabel}</strong> {mod.practiceExercise[lang]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  <strong>{t.taskLabel}</strong> {mod.task[lang]}
                </p>

                <div className="mt-3 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5 text-xs text-slate-300">
                  <p className="font-semibold text-indigo-300">
                    {extra.selfCheckTitle}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {mod.selfCheckCriteria[lang].map((criterion) => (
                      <li key={criterion}>• {criterion}</li>
                    ))}
                  </ul>
                </div>

                {isExerciseOpen && (
                  <div className="mt-4 space-y-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                        {extra.videoTitle}
                      </p>
                      {embedUrl ? (
                        <div className="aspect-video w-full overflow-hidden rounded-lg border border-slate-800">
                          <iframe
                            src={embedUrl}
                            title={mod.name[lang]}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400">
                          {extra.videoPlaceholder}
                        </p>
                      )}
                    </div>

                    <p className="text-slate-300">
                      <strong className="text-indigo-300">
                        {t.exerciseTipLabel}
                      </strong>{" "}
                      {mod.exerciseTip[lang]}
                    </p>

                    <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-400">
                          {t.samplePromptLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyPrompt(mod.samplePrompt[lang], idx)
                          }
                          className="rounded bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                        >
                          {copiedIdx === idx ? t.copiedButton : t.copyButton}
                        </button>
                      </div>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-indigo-100">
                        {mod.samplePrompt[lang]}
                      </p>
                    </div>

                    <div className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                          {t.quizTitle}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-slate-300">
                            {extra.scoreStatus(
                              correctCount,
                              totalQuestions,
                              passedThreshold
                            )}
                          </span>
                          {answeredCount > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                handleRetryModuleQuiz(moduleKey, mod.quizzes)
                              }
                              className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                            >
                              {extra.retryQuizButton}
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-400">
                        {extra.passCriteriaNote(requiredCorrect, totalQuestions)}
                      </p>

                      <div
                        className={`rounded-lg border p-3 text-xs leading-relaxed ${
                          passedThreshold
                            ? "border-emerald-500/35 bg-emerald-950/25 text-emerald-200"
                            : "border-indigo-500/30 bg-indigo-950/25 text-indigo-200"
                        }`}
                      >
                        {nextStepMessage}
                      </div>

                      {mod.quizzes.map((quiz, qIdx) => {
                        const answerKey = `${moduleKey}-q${qIdx}`;
                        const chosenOption = selectedAnswers[answerKey];
                        const hasAnswered = typeof chosenOption === "number";
                        const isCorrect =
                          hasAnswered && chosenOption === quiz.correctIndex;

                        return (
                          <div
                            key={answerKey}
                            className="rounded-lg border border-slate-800/90 bg-slate-950/60 p-3.5"
                          >
                            <p className="text-xs font-semibold text-indigo-300">
                              {qIdx + 1}. {quiz.question[lang]}
                            </p>

                            <div className="mt-2.5 grid gap-2">
                              {quiz.options[lang].map((opt, optIdx) => {
                                const isPicked = chosenOption === optIdx;
                                return (
                                  <button
                                    type="button"
                                    key={opt}
                                    onClick={() =>
                                      handleSelectAnswer(
                                        moduleKey,
                                        qIdx,
                                        optIdx,
                                        mod.quizzes
                                      )
                                    }
                                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition ${
                                      isPicked
                                        ? optIdx === quiz.correctIndex
                                          ? "border-emerald-500 bg-emerald-600/20 text-emerald-100"
                                          : "border-rose-500 bg-rose-600/20 text-rose-100"
                                        : "border-slate-800 bg-slate-950/90 text-slate-300 hover:border-slate-700"
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>

                            {hasAnswered && (
                              <div
                                className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                                  isCorrect
                                    ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-200"
                                    : "border-amber-500/40 bg-amber-950/30 text-amber-200"
                                }`}
                              >
                                <strong>
                                  {isCorrect
                                    ? t.quizCorrectPrefix
                                    : t.quizIncorrectPrefix}
                                </strong>{" "}
                                {quiz.explanation[lang]}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-500/35 bg-slate-900/75 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
              {extra.tutorBadge}
            </span>
            <span className="text-xs text-slate-400">
              {extra.tutorModuleContext(
                activeModule?.name[lang] || current.title[lang]
              )}
            </span>
          </div>

          <h2 className="mt-2 text-2xl font-bold text-white">
            {extra.tutorTitle}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            {extra.tutorSubtitle}
          </p>

          <form onSubmit={handleAskTutor} className="mt-4 space-y-3">
            <textarea
              rows={3}
              value={tutorQuestion}
              onChange={(e) => {
                setTutorQuestion(e.target.value);
                if (tutorError) setTutorError("");
              }}
              placeholder={extra.tutorPlaceholder}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={tutorLoading}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
              >
                {tutorLoading ? extra.tutorThinking : extra.tutorAskButton}
              </button>
              {tutorError && (
                <span className="text-xs font-medium text-rose-300">
                  {tutorError}
                </span>
              )}
            </div>
          </form>

          {tutorReply && (
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/85 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                {extra.tutorLabel}
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-200">
                {tutorReply}
              </p>
            </div>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-500/35 bg-slate-900/75 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                {t.capstoneBadge}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {t.capstoneTitle}
              </h2>
            </div>

            <button
              type="button"
              onClick={handleLoadTemplate}
              className="rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-4 py-2 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/25"
            >
              {t.loadTemplateButton}
            </button>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {t.capstoneSubtitle}
          </p>

          <form onSubmit={handleSaveProject} className="mt-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setProjectType("weekly-plan");
                  setProjectSaved(false);
                }}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                  projectType === "weekly-plan"
                    ? "border-indigo-500 bg-indigo-600/25 text-white"
                    : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                }`}
              >
                {t.weeklyPlanTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setProjectType("prompt-pack");
                  setProjectSaved(false);
                }}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                  projectType === "prompt-pack"
                    ? "border-indigo-500 bg-indigo-600/25 text-white"
                    : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                }`}
              >
                {t.promptPackTab}
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300">
                {t.projectTitleLabel}
              </label>
              <input
                type="text"
                value={projectTitle}
                onChange={(e) => {
                  setProjectTitle(e.target.value);
                  setProjectSaved(false);
                }}
                placeholder={t.projectTitlePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300">
                {t.projectContentLabel}
              </label>
              <textarea
                rows={6}
                value={projectContent}
                onChange={(e) => {
                  setProjectContent(e.target.value);
                  setProjectSaved(false);
                }}
                placeholder={t.projectContentPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                {t.saveProjectButton}
              </button>
              <button
                type="button"
                onClick={handleCopyProject}
                className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
              >
                {projectCopied ? t.copiedButton : t.copyProjectButton}
              </button>
              {projectSaved && (
                <span className="text-xs font-semibold text-emerald-300">
                  {t.projectSavedText}
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default function RoadmapPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 px-6 py-14 text-slate-400">
          ...
        </div>
      }
    >
      <RoadmapContent />
    </Suspense>
  );
}