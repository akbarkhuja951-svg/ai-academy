"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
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
const STREAK_KEY = "ai_academy_streak_v1";

type LessonStage = "watch" | "try" | "feedback";

type StreakState = {
  count: number;
  lastDate: string;
};

type GeneratedVideoQuiz = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

type VideoAnalysisResult = {
  videoId: string | null;
  transcriptSource: "youtube-captions" | "manual" | "none";
  summary: string;
  keyPoints: string[];
  quizzes: GeneratedVideoQuiz[];
  note?: string;
};

type TutorMessageItem = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

type MissedQuizEntry = {
  answerKey: string;
  moduleKey: string;
  moduleName: string;
  qIdx: number;
  quiz: QuizItem;
  chosenOption: number;
};

type FlashcardItem = {
  id: string;
  front: string;
  back: string;
  hint: string;
};

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function readStreak(): StreakState {
  try {
    const raw = window.localStorage.getItem(STREAK_KEY);
    if (!raw) return { count: 0, lastDate: "" };
    const parsed = JSON.parse(raw) as Partial<StreakState>;
    const count =
      typeof parsed.count === "number" && parsed.count >= 0 ? parsed.count : 0;
    const lastDate = typeof parsed.lastDate === "string" ? parsed.lastDate : "";
    return { count, lastDate };
  } catch {
    return { count: 0, lastDate: "" };
  }
}

function bumpStreak(): StreakState {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const current = readStreak();

  if (current.lastDate === today) {
    return current;
  }

  const next: StreakState = {
    count: current.lastDate === yesterday ? current.count + 1 : 1,
    lastDate: today,
  };

  try {
    window.localStorage.setItem(STREAK_KEY, JSON.stringify(next));
  } catch {
    // xato bo'lsa jim o'tkazib yuboramiz
  }
  return next;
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
    pathTitle: string;
    progressNavLink: string;
    stageWatch: string;
    stageTry: string;
    stageFeedback: string;
    youAreHereBadge: string;
    completedNodeBadge: string;
    upcomingNodeBadge: string;
    buildNextLabel: string;
    primaryCtaStart: (step: number) => string;
    primaryCtaContinue: (step: number) => string;
    primaryCtaAllDone: string;
    comparisonTitle: string;
    selfCheckTitle: string;
    videoTitle: string;
    videoPlaceholder: string;
    flashcardBadge: string;
    flashcardTitle: string;
    flashcardSubtitle: string;
    flashcardFrontLabel: string;
    flashcardBackLabel: string;
    flashcardFlipButton: string;
    flashcardHideButton: string;
    flashcardPrevButton: string;
    flashcardNextButton: string;
    flashcardMasteredButton: string;
    flashcardMasteredDone: string;
    analyzeBadge: string;
    analyzeTitle: string;
    analyzeSubtitle: string;
    customVideoUrlPlaceholder: string;
    analyzeButton: string;
    analyzingText: string;
    transcriptPlaceholder: string;
    summaryHeading: string;
    keyPointsHeading: string;
    videoQuizHeading: string;
    reviewBadge: string;
    reviewTitle: string;
    reviewSubtitle: string;
    reviewEmptyText: string;
    reviewCountBadge: (count: number) => string;
    tutorBadge: string;
    tutorTitle: string;
    tutorSubtitle: string;
    tutorModuleContext: (title: string) => string;
    tutorPlaceholder: string;
    tutorAskButton: string;
    tutorThinking: string;
    tutorLabel: string;
    tutorEmptyError: string;
    quickPrompts: string[];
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
    pathTitle: "Mening Yo‘lim",
    progressNavLink: "Natijalarim",
    stageWatch: "1. Watch",
    stageTry: "2. Try",
    stageFeedback: "3. Get Feedback",
    youAreHereBadge: "SIZ SHU YERDASIZ",
    completedNodeBadge: "BAJARILDI",
    upcomingNodeBadge: "KEYINGI QADAM",
    buildNextLabel: "Keyin nima qurasiz:",
    primaryCtaStart: (step) => `${step}-modulni boshlash`,
    primaryCtaContinue: (step) => `${step}-modulni davom ettirish`,
    primaryCtaAllDone: "Yakuniy mini-loyihani yakunlash",
    comparisonTitle: "So‘rovni solishtirish (yomon vs yaxshilangan)",
    selfCheckTitle: "O‘zini tekshirish mezoni",
    videoTitle: "Video dars",
    videoPlaceholder:
      "Ushbu modul uchun video dars havolasi tez orada qo‘shiladi.",
    flashcardBadge: "Fleskartalar",
    flashcardTitle: "Asosiy tushunchalarni yodlash",
    flashcardSubtitle:
      "Joriy modulning maqsadi, asosiy fikri va mezonlari bo‘yicha qisqa kartalar. Avval javobni o‘ylab ko‘ring, keyin kartani oching.",
    flashcardFrontLabel: "Savol / Tushuncha",
    flashcardBackLabel: "Xulosa va misol",
    flashcardFlipButton: "Javobni ko‘rsatish",
    flashcardHideButton: "Savolga qaytish",
    flashcardPrevButton: "← Oldingi",
    flashcardNextButton: "Keyingi →",
    flashcardMasteredButton: "Yodladim",
    flashcardMasteredDone: "✓ Yodlangan",
    analyzeBadge: "YouTube AI Tahlil",
    analyzeTitle: "Video darsdan konspekt va test chiqarish",
    analyzeSubtitle:
      "Modul videosi yoki siz kiritgan YouTube havolasi subtitr/transkripti asosida qisqa konspekt, asosiy xulosalar va test savollari tayyorlanadi. Subtitr bo‘lmasa, matnni o‘zingiz joylashtiring.",
    customVideoUrlPlaceholder:
      "Ixtiyoriy YouTube havola (bo‘sh qoldirilsa, joriy modul videosi ishlatiladi)...",
    analyzeButton: "Videoni tahlil qilish",
    analyzingText: "Video tahlil qilinmoqda...",
    transcriptPlaceholder:
      "Ixtiyoriy: agar videoda subtitr bo‘lmasa, dars matni yoki transkriptini shu yerga qo‘ying...",
    summaryHeading: "Qisqa konspekt",
    keyPointsHeading: "Asosiy xulosalar",
    videoQuizHeading: "Video bo‘yicha mini-test",
    reviewBadge: "Xato Savollar (Review Queue)",
    reviewTitle: "Xato javoblarni qayta ishlash",
    reviewSubtitle:
      "Testlarda xato belgilangan savollar shu yerda jamlanadi. To‘g‘ri variantni tanlasangiz, savol avtomatik ro‘yxatdan chiqadi.",
    reviewEmptyText:
      "Hozircha xato savollar yo‘q — barcha belgilangan savollar to‘g‘ri!",
    reviewCountBadge: (count) => `${count} ta xato savol`,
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
    quickPrompts: [
      "Oddiy tilda tushuntir",
      "Hayotiy misol ber",
      "1 ta savol bilan tekshir",
    ],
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
    pathTitle: "Мой путь",
    progressNavLink: "Прогресс",
    stageWatch: "1. Watch",
    stageTry: "2. Try",
    stageFeedback: "3. Get Feedback",
    youAreHereBadge: "ВЫ ЗДЕСЬ",
    completedNodeBadge: "ГОТОВО",
    upcomingNodeBadge: "ДАЛЕЕ",
    buildNextLabel: "Что вы создадите дальше:",
    primaryCtaStart: (step) => `Начать модуль ${step}`,
    primaryCtaContinue: (step) => `Продолжить модуль ${step}`,
    primaryCtaAllDone: "Завершить итоговый мини-проект",
    comparisonTitle: "Сравнение запросов (слабый vs улучшенный)",
    selfCheckTitle: "Критерии самопроверки",
    videoTitle: "Видеоурок",
    videoPlaceholder:
      "Ссылка на видеоурок для этого модуля скоро будет добавлена.",
    flashcardBadge: "Флешкарточки",
    flashcardTitle: "Запоминание ключевых понятий",
    flashcardSubtitle:
      "Короткие карточки по цели, сути и критериям текущего модуля. Сначала вспомните ответ, затем откройте карточку.",
    flashcardFrontLabel: "Вопрос / Понятие",
    flashcardBackLabel: "Суть и пример",
    flashcardFlipButton: "Показать ответ",
    flashcardHideButton: "К вопросу",
    flashcardPrevButton: "← Назад",
    flashcardNextButton: "Далее →",
    flashcardMasteredButton: "Запомнил",
    flashcardMasteredDone: "✓ Запомнено",
    analyzeBadge: "YouTube AI Анализ",
    analyzeTitle: "Конспект и мини-тест по видеоуроку",
    analyzeSubtitle:
      "По субтитрам или транскрипту видео модуля или указанной ссылки формируются краткий конспект, тезисы и вопросы. Если субтитров нет, вставьте текст вручную.",
    customVideoUrlPlaceholder:
      "Необязательная ссылка на YouTube (если пусто — берётся видео текущего модуля)...",
    analyzeButton: "Анализировать видео",
    analyzingText: "Анализирую видео...",
    transcriptPlaceholder:
      "Необязательно: если у видео нет субтитров, вставьте сюда текст или транскрипт урока...",
    summaryHeading: "Краткий конспект",
    keyPointsHeading: "Ключевые тезисы",
    videoQuizHeading: "Мини-тест по видео",
    reviewBadge: "Ошибки (Review Queue)",
    reviewTitle: "Работа над ошибками в тестах",
    reviewSubtitle:
      "Здесь собираются вопросы с неверным ответом. Выберите правильный вариант — вопрос автоматически уйдёт из списка ошибок.",
    reviewEmptyText:
      "Ошибок пока нет — все отмеченные ответы верные!",
    reviewCountBadge: (count) => `Ошибок: ${count}`,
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
    quickPrompts: [
      "Объясни простыми словами",
      "Приведи пример из жизни",
      "Проверь меня 1 вопросом",
    ],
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
    pathTitle: "My Path",
    progressNavLink: "Progress",
    stageWatch: "1. Watch",
    stageTry: "2. Try",
    stageFeedback: "3. Get Feedback",
    youAreHereBadge: "YOU ARE HERE",
    completedNodeBadge: "COMPLETED",
    upcomingNodeBadge: "UP NEXT",
    buildNextLabel: "What you’ll build next:",
    primaryCtaStart: (step) => `Start Module ${step}`,
    primaryCtaContinue: (step) => `Continue Module ${step}`,
    primaryCtaAllDone: "Finish Capstone Mini-Project",
    comparisonTitle: "Prompt comparison (weak vs improved)",
    selfCheckTitle: "Self-check criteria",
    videoTitle: "Video lesson",
    videoPlaceholder:
      "A video lesson link for this module will be added soon.",
    flashcardBadge: "Flashcards",
    flashcardTitle: "Memorize core concepts",
    flashcardSubtitle:
      "Concise cards covering the current module’s goal, core idea, and checks. Recall the answer first, then flip the card.",
    flashcardFrontLabel: "Prompt / Concept",
    flashcardBackLabel: "Takeaway & example",
    flashcardFlipButton: "Show answer",
    flashcardHideButton: "Show prompt",
    flashcardPrevButton: "← Previous",
    flashcardNextButton: "Next →",
    flashcardMasteredButton: "Got it",
    flashcardMasteredDone: "✓ Mastered",
    analyzeBadge: "YouTube AI Analysis",
    analyzeTitle: "Summary & mini-quiz from the video lesson",
    analyzeSubtitle:
      "Generates a concise summary, key takeaways, and quiz items from the module video or a custom YouTube URL. Paste text manually if captions are unavailable.",
    customVideoUrlPlaceholder:
      "Optional YouTube URL (leave blank to use the current module video)...",
    analyzeButton: "Analyze video",
    analyzingText: "Analyzing video...",
    transcriptPlaceholder:
      "Optional: if no captions are available, paste the lesson transcript or notes here...",
    summaryHeading: "Concise summary",
    keyPointsHeading: "Key takeaways",
    videoQuizHeading: "Video mini-quiz",
    reviewBadge: "Mistakes (Review Queue)",
    reviewTitle: "Review missed quiz questions",
    reviewSubtitle:
      "Questions you answered incorrectly appear here. Pick the right option to clear them from your review queue.",
    reviewEmptyText:
      "No missed questions right now — every answered item is correct!",
    reviewCountBadge: (count) => `${count} missed`,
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
    quickPrompts: [
      "Explain in simple terms",
      "Give a real-life example",
      "Quiz me with 1 question",
    ],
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
  const [lessonStage, setLessonStage] = useState<LessonStage>("watch");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [moduleNotice, setModuleNotice] = useState("");

  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<string[]>([]);

  const [customVideoUrl, setCustomVideoUrl] = useState("");
  const [manualTranscript, setManualTranscript] = useState("");
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const [analysisResult, setAnalysisResult] =
    useState<VideoAnalysisResult | null>(null);
  const [videoQuizChoices, setVideoQuizChoices] = useState<
    Record<number, number>
  >({});

  const [tutorQuestion, setTutorQuestion] = useState("");
  const [tutorHistory, setTutorHistory] = useState<TutorMessageItem[]>([]);
  const [tutorError, setTutorError] = useState("");
  const [tutorLoading, setTutorLoading] = useState(false);

  const [streak, setStreak] = useState<StreakState>({ count: 0, lastDate: "" });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const [projectType, setProjectType] = useState<ProjectType>("weekly-plan");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectContent, setProjectContent] = useState("");
  const [projectSaved, setProjectSaved] = useState(false);
  const [projectCopied, setProjectCopied] = useState(false);

  const moduleCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const capstoneRef = useRef<HTMLDivElement | null>(null);

  const t = uiDictionaries[lang];
  const extra = extraLabels[lang];

  const recordDailyActivity = useCallback(() => {
    setStreak(bumpStreak());
  }, []);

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
      setStreak(readStreak());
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

  const firstIncompleteIdx = current.modules.findIndex(
    (_, idx) => !completedIds.includes(`${goal}-${idx}`)
  );
  const currentModuleIdx = firstIncompleteIdx === -1 ? 0 : firstIncompleteIdx;
  const allModulesCompleted = firstIncompleteIdx === -1;

  const activeModule =
    openExerciseIdx !== null && current.modules[openExerciseIdx]
      ? current.modules[openExerciseIdx]
      : current.modules[currentModuleIdx] || current.modules[0];

  const flashcards: FlashcardItem[] = activeModule
    ? [
        {
          id: `${goal}-${activeModule.stepNumber}-objective`,
          front:
            lang === "ru"
              ? `Главная цель модуля «${activeModule.name[lang]}»`
              : lang === "en"
              ? `Core objective of «${activeModule.name[lang]}»`
              : `«${activeModule.name[lang]}» modulining asosiy maqsadi nima?`,
          back: activeModule.objective[lang],
          hint: activeModule.name[lang],
        },
        {
          id: `${goal}-${activeModule.stepNumber}-lesson`,
          front:
            lang === "ru"
              ? `Ключевая идея урока: ${activeModule.name[lang]}`
              : lang === "en"
              ? `Key lesson concept: ${activeModule.name[lang]}`
              : `Darsning asosiy g‘oyasi nimadan iborat?`,
          back: activeModule.lesson[lang],
          hint: activeModule.practiceExercise[lang],
        },
        {
          id: `${goal}-${activeModule.stepNumber}-example`,
          front:
            lang === "ru"
              ? `Практический пример в этом модуле`
              : lang === "en"
              ? `Practical example in this module`
              : `Ushbu modul bo‘yicha amaliy misol qanday ishlaydi?`,
          back: activeModule.example[lang],
          hint: activeModule.badVsGoodPrompt.good[lang],
        },
        ...activeModule.selfCheckCriteria[lang].map((criterion, cIdx) => ({
          id: `${goal}-${activeModule.stepNumber}-check-${cIdx}`,
          front:
            lang === "ru"
              ? `Как проверить себя: ${criterion}`
              : lang === "en"
              ? `Self-check point: ${criterion}`
              : `O‘zini tekshirish: ${criterion}`,
          back: activeModule.task[lang],
          hint: activeModule.exerciseTip[lang],
        })),
      ]
    : [];

  useEffect(() => {
    setCardIndex(0);
    setCardFlipped(false);
  }, [goal, activeModule?.stepNumber]);

  const safeCardIndex =
    flashcards.length > 0 ? Math.min(cardIndex, flashcards.length - 1) : 0;
  const currentCard = flashcards[safeCardIndex] || null;
  const isCurrentCardMastered = currentCard
    ? masteredCards.includes(currentCard.id)
    : false;

  const missedEntries: MissedQuizEntry[] = [];
  current.modules.forEach((mod, mIdx) => {
    const moduleKey = `${goal}-${mIdx}`;
    mod.quizzes.forEach((quiz, qIdx) => {
      const answerKey = `${moduleKey}-q${qIdx}`;
      const chosen = selectedAnswers[answerKey];
      if (typeof chosen === "number" && chosen !== quiz.correctIndex) {
        missedEntries.push({
          answerKey,
          moduleKey,
          moduleName: mod.name[lang],
          qIdx,
          quiz,
          chosenOption: chosen,
        });
      }
    });
  });

  const latestAssistantReply =
    [...tutorHistory].reverse().find((m) => m.role === "assistant")?.text || "";

  const handlePrimaryCtaClick = () => {
    if (allModulesCompleted) {
      capstoneRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    setOpenExerciseIdx(currentModuleIdx);
    setLessonStage("watch");
    requestAnimationFrame(() => {
      moduleCardRefs.current[currentModuleIdx]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handleAnalyzeVideo = async () => {
    setAnalysisError("");
    setAnalysisLoading(true);
    setVideoQuizChoices({});

    const targetUrl = customVideoUrl.trim() || activeModule?.videoUrl || "";

    try {
      const res = await fetch("/api/youtube-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoUrl: targetUrl,
          manualTranscript: manualTranscript.trim(),
          lang,
          moduleTitle: activeModule?.name[lang] || current.title[lang],
        }),
      });

      const data = (await res.json()) as VideoAnalysisResult & {
        error?: string;
      };
      if (!res.ok) {
        setAnalysisError(data.error || "Videoni tahlil qilishda xato yuz berdi.");
      } else {
        setAnalysisResult(data);
        recordDailyActivity();
      }
    } catch {
      setAnalysisError("Server bilan bog‘lanishda xato yuz berdi.");
    } finally {
      setAnalysisLoading(false);
    }
  };

  const sendTutorMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      setTutorError(extra.tutorEmptyError);
      return;
    }

    setTutorError("");
    setTutorLoading(true);

    const userMsg: TutorMessageItem = {
      id: `${Date.now()}-u`,
      role: "user",
      text: trimmed,
    };
    setTutorHistory((prev) => [...prev, userMsg]);
    setTutorQuestion("");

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
        const replyText = data.reply || "";
        const botMsg: TutorMessageItem = {
          id: `${Date.now()}-a`,
          role: "assistant",
          text: replyText,
        };
        setTutorHistory((prev) => [...prev, botMsg]);
        recordDailyActivity();
      }
    } catch {
      setTutorError("Server bilan bog‘lanishda xato yuz berdi.");
    } finally {
      setTutorLoading(false);
    }
  };

  const handleAskTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendTutorMessage(tutorQuestion);
  };

  const handleQuickPrompt = async (promptText: string) => {
    const moduleTitle = activeModule?.name[lang] || current.title[lang];
    const combined = `${promptText} («${moduleTitle}» mavzusi bo‘yicha).`;
    await sendTutorMessage(combined);
  };

  const handleSpeakReply = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!latestAssistantReply.trim()) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(latestAssistantReply);
    utterance.lang =
      lang === "ru" ? "ru-RU" : lang === "en" ? "en-US" : "uz-UZ";
    utterance.rate = 1;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleListenQuestion = () => {
    if (typeof window === "undefined") return;
    const SpeechRec =
      (
        window as unknown as {
          SpeechRecognition?: new () => {
            lang: string;
            interimResults: boolean;
            maxAlternatives: number;
            onresult:
              | ((e: {
                  results: ArrayLike<ArrayLike<{ transcript: string }>>;
                }) => void)
              | null;
            onerror: (() => void) | null;
            onend: (() => void) | null;
            start: () => void;
          };
          webkitSpeechRecognition?: new () => {
            lang: string;
            interimResults: boolean;
            maxAlternatives: number;
            onresult:
              | ((e: {
                  results: ArrayLike<ArrayLike<{ transcript: string }>>;
                }) => void)
              | null;
            onerror: (() => void) | null;
            onend: (() => void) | null;
            start: () => void;
          };
        }
      ).SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => {
            lang: string;
            interimResults: boolean;
            maxAlternatives: number;
            onresult:
              | ((e: {
                  results: ArrayLike<ArrayLike<{ transcript: string }>>;
                }) => void)
              | null;
            onerror: (() => void) | null;
            onend: (() => void) | null;
            start: () => void;
          };
        }
      ).webkitSpeechRecognition;

    if (!SpeechRec) {
      setTutorError(
        lang === "ru"
          ? "Этот браузер не поддерживает голосовой ввод."
          : lang === "en"
          ? "This browser does not support voice input."
          : "Bu brauzer ovozli kiritishni qo‘llab-quvvatlamaydi."
      );
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang =
      lang === "ru" ? "ru-RU" : lang === "en" ? "en-US" : "uz-UZ";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setTutorError("");
    setIsListening(true);

    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript?.trim() || "";
      if (spoken) {
        setTutorQuestion((prev) => (prev ? `${prev} ${spoken}` : spoken));
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const toggleModule = (
    moduleKey: string,
    canCompleteByQuiz: boolean,
    requiredCount: number,
    totalCount: number
  ) => {
    setCompletedIds((prev) => {
      const exists = prev.includes(moduleKey);
      if (exists) {
        setModuleNotice("");
        const next = prev.filter((item) => item !== moduleKey);
        saveCompletedToStorage(next);
        return next;
      }

      if (!canCompleteByQuiz) {
        setModuleNotice(
          lang === "ru"
            ? `Сначала выполните порог теста модуля (минимум ${requiredCount} из ${totalCount}).`
            : lang === "en"
            ? `Meet the module quiz pass threshold first (at least ${requiredCount} of ${totalCount}).`
            : `Avval modul testidan o‘tish mezonini bajaring (kamida ${requiredCount}/${totalCount} to‘g‘ri javob).`
        );
        return prev;
      }

      setModuleNotice("");
      const next = [...prev, moduleKey];
      saveCompletedToStorage(next);
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
    setSelectedAnswers({});
    setMasteredCards([]);
    setModuleNotice("");
    setProjectTitle("");
    setProjectContent("");
    try {
      window.localStorage.removeItem(COMPLETED_KEY);
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(CAPSTONE_KEY);
      window.localStorage.removeItem(QUIZ_ANSWERS_KEY);
      window.localStorage.removeItem(STREAK_KEY);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
    setStreak({ count: 0, lastDate: "" });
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
    recordDailyActivity();

    const correctCount = countCorrectAnswers(moduleKey, quizzes, updatedAnswers);
    const requiredCount = getRequiredCorrectCount(quizzes.length);

    if (correctCount >= requiredCount && !completedIds.includes(moduleKey)) {
      setModuleNotice("");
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

  const handleMarkCardMastered = (cardId: string) => {
    setMasteredCards((prev) =>
      prev.includes(cardId) ? prev : [...prev, cardId]
    );
    recordDailyActivity();
    if (flashcards.length > 1) {
      setCardFlipped(false);
      setCardIndex((prev) => (prev + 1) % flashcards.length);
    }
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
  const progressPercent = Math.round(
    (currentCompletedCount / Math.max(1, current.modules.length)) * 100
  );

  const currentStepNumber = current.modules[currentModuleIdx]?.stepNumber ?? 1;
  const primaryCtaLabel = allModulesCompleted
    ? extra.primaryCtaAllDone
    : currentCompletedCount > 0
    ? extra.primaryCtaContinue(currentStepNumber)
    : extra.primaryCtaStart(currentStepNumber);

  return (
    <main className="min-h-screen bg-slate-950 pb-28 text-white">
      <header className="border-b border-slate-800 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-lg font-bold tracking-tight sm:text-xl">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs sm:gap-4 sm:text-sm">
            <Link
              href="/progress"
              className="text-slate-300 transition hover:text-white"
            >
              {extra.progressNavLink}
            </Link>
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

      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <AuthSyncBar onCloudLoaded={handleCloudLoaded} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-block rounded-full border border-indigo-500/35 bg-indigo-500/15 px-3.5 py-1 text-xs font-semibold text-indigo-200">
              {extra.pathTitle}
            </span>
            <span className="inline-block rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300">
              {t.badge}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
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

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
          {current.title[lang]}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
          {current.subtitle[lang]}
        </p>

        <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              {t.levelPrefix}{" "}
              <strong className="text-white">{levelLabels[level][lang]}</strong>
            </span>
            <span className="font-semibold text-indigo-300">
              {t.completedPrefix} {currentCompletedCount} /{" "}
              {current.modules.length} {t.modulesUnit} ({progressPercent}%)
            </span>
            <span className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-200">
              🔥 {streak.count}{" "}
              {lang === "ru"
                ? "дн. подряд"
                : lang === "en"
                ? "day streak"
                : "kun ketma-ket"}
            </span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {moduleNotice && (
          <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-xs font-medium text-amber-200">
            {moduleNotice}
          </div>
        )}

        <div className="relative mt-8 pl-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-3 w-0.5 bg-gradient-to-b from-emerald-500/70 via-indigo-500 to-slate-800 sm:left-4"
          />

          <div className="space-y-5">
            {current.modules.map((mod, idx) => {
              const moduleKey = `${goal}-${idx}`;
              const isDone = completedIds.includes(moduleKey);
              const isCurrentNode =
                !allModulesCompleted && idx === currentModuleIdx;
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
                  ref={(el) => {
                    moduleCardRefs.current[idx] = el;
                  }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 text-[11px] font-bold sm:-left-10 sm:h-8 sm:w-8 sm:text-xs ${
                      isDone
                        ? "border-emerald-400 bg-emerald-500 text-slate-950"
                        : isCurrentNode
                        ? "border-indigo-300 bg-indigo-600 text-white ring-4 ring-indigo-500/25"
                        : "border-slate-700 bg-slate-900 text-slate-400"
                    }`}
                  >
                    {isDone ? "✓" : mod.stepNumber}
                  </span>

                  <div
                    className={`rounded-2xl border p-4 transition sm:p-6 ${
                      isCurrentNode
                        ? "border-indigo-400/70 bg-slate-900/95 shadow-lg shadow-indigo-950/40"
                        : isDone
                        ? "border-emerald-500/35 bg-emerald-950/15"
                        : "border-slate-800 bg-slate-900/55 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-semibold uppercase tracking-wider ${
                            isDone
                              ? "text-emerald-400"
                              : isCurrentNode
                              ? "text-indigo-300"
                              : "text-slate-400"
                          }`}
                        >
                          {mod.stepNumber}-{t.modulePrefix}
                        </span>
                        {isCurrentNode && (
                          <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-indigo-200">
                            {extra.youAreHereBadge}
                          </span>
                        )}
                        {isDone && (
                          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                            {extra.completedNodeBadge}
                          </span>
                        )}
                        {!isDone && !isCurrentNode && (
                          <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-400">
                            {extra.upcomingNodeBadge}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (isExerciseOpen) {
                              setOpenExerciseIdx(null);
                            } else {
                              setOpenExerciseIdx(idx);
                              setLessonStage("watch");
                            }
                          }}
                          className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
                        >
                          {isExerciseOpen
                            ? t.closeDetailsButton
                            : t.openDetailsButton}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            toggleModule(
                              moduleKey,
                              passedThreshold || totalQuestions === 0,
                              requiredCorrect,
                              totalQuestions
                            )
                          }
                          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                            isDone
                              ? "bg-emerald-600 text-white hover:bg-emerald-500"
                              : "border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-indigo-500 hover:text-white"
                          }`}
                        >
                          {isDone
                            ? t.markedCompletedButton
                            : t.markCompletedButton}
                        </button>
                      </div>
                    </div>

                    <h2 className="mt-2.5 text-lg font-bold text-white sm:text-xl">
                      {mod.name[lang]}
                    </h2>

                    <div className="mt-2.5 rounded-xl border border-indigo-500/20 bg-indigo-950/20 px-3.5 py-2.5 text-xs leading-relaxed text-indigo-100 sm:text-sm">
                      <span className="font-semibold text-indigo-300">
                        {extra.buildNextLabel}{" "}
                      </span>
                      {mod.task[lang]}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <strong>{t.objectiveLabel}</strong> {mod.objective[lang]}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      <strong>{t.lessonLabel}</strong> {mod.lesson[lang]}
                    </p>

                    {isExerciseOpen && (
                      <div className="mt-4 space-y-4 rounded-2xl border border-indigo-500/30 bg-slate-950/85 p-3.5 text-sm sm:p-5">
                        <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-800 bg-slate-900/90 p-1">
                          {(
                            [
                              { id: "watch", label: extra.stageWatch },
                              { id: "try", label: extra.stageTry },
                              { id: "feedback", label: extra.stageFeedback },
                            ] as Array<{ id: LessonStage; label: string }>
                          ).map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => setLessonStage(st.id)}
                              className={`min-h-[40px] rounded-lg px-2 py-1.5 text-xs font-bold transition ${
                                lessonStage === st.id
                                  ? "bg-indigo-600 text-white shadow"
                                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>

                        {lessonStage === "watch" && (
                          <div className="space-y-4">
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

                            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3.5 text-xs text-slate-300">
                              <p className="font-semibold text-indigo-300">
                                {extra.selfCheckTitle}
                              </p>
                              <ul className="mt-1.5 space-y-1">
                                {mod.selfCheckCriteria[lang].map((criterion) => (
                                  <li key={criterion}>• {criterion}</li>
                                ))}
                              </ul>
                            </div>

                            <button
                              type="button"
                              onClick={() => setLessonStage("try")}
                              className="h-11 w-full rounded-xl bg-indigo-600 px-4 text-xs font-bold text-white transition hover:bg-indigo-500"
                            >
                              {extra.stageTry} →
                            </button>
                          </div>
                        )}

                        {lessonStage === "try" && (
                          <div className="space-y-4">
                            <div className="grid gap-2 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3 text-xs sm:grid-cols-2">
                              <div className="rounded-lg border border-rose-500/20 bg-rose-950/15 p-3 text-rose-200">
                                {mod.badVsGoodPrompt.bad[lang]}
                              </div>
                              <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/15 p-3 text-emerald-200">
                                {mod.badVsGoodPrompt.good[lang]}
                              </div>
                            </div>

                            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                              <strong>{t.exampleLabel}</strong>{" "}
                              {mod.example[lang]}
                            </p>
                            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                              <strong>{t.practiceLabel}</strong>{" "}
                              {mod.practiceExercise[lang]}
                            </p>

                            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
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
                                  {copiedIdx === idx
                                    ? t.copiedButton
                                    : t.copyButton}
                                </button>
                              </div>
                              <p className="mt-2 font-mono text-xs leading-relaxed text-indigo-100">
                                {mod.samplePrompt[lang]}
                              </p>
                            </div>

                            <div className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 sm:p-4">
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
                                        handleRetryModuleQuiz(
                                          moduleKey,
                                          mod.quizzes
                                        )
                                      }
                                      className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                                    >
                                      {extra.retryQuizButton}
                                    </button>
                                  )}
                                </div>
                              </div>

                              <p className="text-xs text-slate-400">
                                {extra.passCriteriaNote(
                                  requiredCorrect,
                                  totalQuestions
                                )}
                              </p>

                              {mod.quizzes.map((quiz, qIdx) => {
                                const answerKey = `${moduleKey}-q${qIdx}`;
                                const chosenOption = selectedAnswers[answerKey];
                                const hasAnswered =
                                  typeof chosenOption === "number";
                                const isCorrect =
                                  hasAnswered &&
                                  chosenOption === quiz.correctIndex;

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
                                            className={`min-h-[44px] rounded-lg border px-3.5 py-2.5 text-left text-xs transition ${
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

                            <button
                              type="button"
                              onClick={() => setLessonStage("feedback")}
                              className="h-11 w-full rounded-xl bg-indigo-600 px-4 text-xs font-bold text-white transition hover:bg-indigo-500"
                            >
                              {extra.stageFeedback} →
                            </button>
                          </div>
                        )}

                        {lessonStage === "feedback" && (
                          <div className="space-y-3">
                            <div
                              className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                                passedThreshold
                                  ? "border-emerald-500/35 bg-emerald-950/25 text-emerald-200"
                                  : "border-indigo-500/30 bg-indigo-950/25 text-indigo-200"
                              }`}
                            >
                              {nextStepMessage}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-xs">
                              <span className="font-semibold text-slate-200">
                                {extra.scoreStatus(
                                  correctCount,
                                  totalQuestions,
                                  passedThreshold
                                )}
                              </span>
                              <span className="text-amber-300">
                                {extra.reviewCountBadge(missedEntries.length)}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => setLessonStage("try")}
                                className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
                              >
                                ← {extra.stageTry}
                              </button>

                              {hasNextModule && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextIdx = idx + 1;
                                    setOpenExerciseIdx(nextIdx);
                                    setLessonStage("watch");
                                    requestAnimationFrame(() => {
                                      moduleCardRefs.current[
                                        nextIdx
                                      ]?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start",
                                      });
                                    });
                                  }}
                                  className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-500"
                                >
                                  {lang === "ru"
                                    ? "Следующий модуль →"
                                    : lang === "en"
                                    ? "Next module →"
                                    : "Keyingi modul →"}
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {currentCard && (
          <div className="mt-10 rounded-2xl border border-indigo-500/35 bg-slate-900/75 p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                {extra.flashcardBadge}
              </span>
              <span className="text-xs font-medium text-slate-300">
                {safeCardIndex + 1} / {flashcards.length} •{" "}
                {extra.tutorModuleContext(
                  activeModule?.name[lang] || current.title[lang]
                )}
              </span>
            </div>

            <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              {extra.flashcardTitle}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {extra.flashcardSubtitle}
            </p>

            <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/90 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                {cardFlipped
                  ? extra.flashcardBackLabel
                  : extra.flashcardFrontLabel}
              </p>
              <p className="mt-2.5 text-sm font-semibold leading-relaxed text-white sm:text-base">
                {cardFlipped ? currentCard.back : currentCard.front}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                💡 {currentCard.hint}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCardFlipped(false);
                    setCardIndex((prev) =>
                      prev === 0 ? flashcards.length - 1 : prev - 1
                    );
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
                >
                  {extra.flashcardPrevButton}
                </button>
                <button
                  type="button"
                  onClick={() => setCardFlipped((prev) => !prev)}
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
                >
                  {cardFlipped
                    ? extra.flashcardHideButton
                    : extra.flashcardFlipButton}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCardFlipped(false);
                    setCardIndex((prev) => (prev + 1) % flashcards.length);
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
                >
                  {extra.flashcardNextButton}
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleMarkCardMastered(currentCard.id)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                  isCurrentCardMastered
                    ? "border-emerald-500/50 bg-emerald-600/20 text-emerald-200"
                    : "border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                }`}
              >
                {isCurrentCardMastered
                  ? extra.flashcardMasteredDone
                  : extra.flashcardMasteredButton}
              </button>
            </div>
          </div>
        )}

        <div className="mt-10 rounded-2xl border border-amber-500/35 bg-slate-900/75 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
              {extra.reviewBadge}
            </span>
            <span className="text-xs font-semibold text-amber-200">
              {extra.reviewCountBadge(missedEntries.length)}
            </span>
          </div>

          <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
            {extra.reviewTitle}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {extra.reviewSubtitle}
          </p>

          {missedEntries.length === 0 ? (
            <p className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-4 py-3 text-xs text-emerald-200">
              {extra.reviewEmptyText}
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {missedEntries.map((item) => {
                const modForItem = current.modules.find(
                  (_, mIdx) => `${goal}-${mIdx}` === item.moduleKey
                );
                return (
                  <div
                    key={item.answerKey}
                    className="rounded-xl border border-slate-800 bg-slate-950/85 p-4"
                  >
                    <p className="text-xs font-semibold text-amber-300">
                      {item.moduleName} • #{item.qIdx + 1}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {item.quiz.question[lang]}
                    </p>
                    <div className="mt-2.5 grid gap-1.5">
                      {item.quiz.options[lang].map((opt, optIdx) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() =>
                            handleSelectAnswer(
                              item.moduleKey,
                              item.qIdx,
                              optIdx,
                              modForItem?.quizzes || []
                            )
                          }
                          className={`rounded-lg border px-3.5 py-2 text-left text-xs transition ${
                            optIdx === item.chosenOption
                              ? "border-rose-500/60 bg-rose-950/30 text-rose-200"
                              : "border-slate-800 bg-slate-900 text-slate-200 hover:border-indigo-500"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                      {item.quiz.explanation[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-500/35 bg-slate-900/75 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
              {extra.analyzeBadge}
            </span>
            <span className="text-xs text-slate-400">
              {extra.tutorModuleContext(
                activeModule?.name[lang] || current.title[lang]
              )}
            </span>
          </div>

          <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
            {extra.analyzeTitle}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {extra.analyzeSubtitle}
          </p>

          <div className="mt-4 space-y-3">
            <input
              type="text"
              value={customVideoUrl}
              onChange={(e) => setCustomVideoUrl(e.target.value)}
              placeholder={extra.customVideoUrlPlaceholder}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <textarea
              rows={3}
              value={manualTranscript}
              onChange={(e) => setManualTranscript(e.target.value)}
              placeholder={extra.transcriptPlaceholder}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAnalyzeVideo}
                disabled={analysisLoading}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
              >
                {analysisLoading ? extra.analyzingText : extra.analyzeButton}
              </button>
              {analysisError && (
                <span className="text-xs font-medium text-rose-300">
                  {analysisError}
                </span>
              )}
            </div>
          </div>

          {analysisResult && (
            <div className="mt-5 space-y-4 rounded-xl border border-slate-800 bg-slate-950/85 p-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  {extra.summaryHeading}
                </p>
                <p className="mt-1.5 leading-relaxed text-slate-200">
                  {analysisResult.summary}
                </p>
              </div>

              {analysisResult.keyPoints.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    {extra.keyPointsHeading}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                    {analysisResult.keyPoints.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              )}

              {analysisResult.quizzes.length > 0 && (
                <div className="space-y-3 border-t border-slate-800 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    {extra.videoQuizHeading}
                  </p>
                  {analysisResult.quizzes.map((vq, idx) => {
                    const picked = videoQuizChoices[idx];
                    const answered = typeof picked === "number";
                    const ok = answered && picked === vq.correctIndex;
                    return (
                      <div
                        key={vq.question}
                        className="rounded-lg border border-slate-800 bg-slate-900/70 p-3"
                      >
                        <p className="text-xs font-semibold text-white">
                          {idx + 1}. {vq.question}
                        </p>
                        <div className="mt-2 grid gap-1.5">
                          {vq.options.map((opt, optIdx) => (
                            <button
                              type="button"
                              key={opt}
                              onClick={() =>
                                setVideoQuizChoices((prev) => ({
                                  ...prev,
                                  [idx]: optIdx,
                                }))
                              }
                              className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                                picked === optIdx
                                  ? optIdx === vq.correctIndex
                                    ? "border-emerald-500 bg-emerald-600/20 text-emerald-100"
                                    : "border-rose-500 bg-rose-600/20 text-rose-100"
                                  : "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        {answered && (
                          <p
                            className={`mt-2 text-xs ${
                              ok ? "text-emerald-300" : "text-amber-300"
                            }`}
                          >
                            {vq.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {analysisResult.note && (
                <p className="text-xs text-slate-400">{analysisResult.note}</p>
              )}
            </div>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-500/35 bg-slate-900/75 p-5 sm:p-8">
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

          <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
            {extra.tutorTitle}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {extra.tutorSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {extra.quickPrompts.map((qp) => (
              <button
                key={qp}
                type="button"
                disabled={tutorLoading}
                onClick={() => void handleQuickPrompt(qp)}
                className="rounded-lg border border-indigo-500/35 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-200 transition hover:bg-indigo-500/20 disabled:opacity-50"
              >
                {qp}
              </button>
            ))}
          </div>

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
              <button
                type="button"
                onClick={handleListenQuestion}
                disabled={isListening}
                className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-indigo-500 hover:text-white disabled:opacity-50"
              >
                {isListening
                  ? lang === "ru"
                    ? "Слушаю..."
                    : lang === "en"
                    ? "Listening..."
                    : "Tinglanmoqda..."
                  : lang === "ru"
                  ? "🎤 Голосовой вопрос"
                  : lang === "en"
                  ? "🎤 Voice question"
                  : "🎤 Ovozli savol"}
              </button>
              {tutorError && (
                <span className="text-xs font-medium text-rose-300">
                  {tutorError}
                </span>
              )}
            </div>
          </form>

          {tutorHistory.length > 0 && (
            <div className="mt-5 space-y-3 rounded-xl border border-slate-800 bg-slate-950/85 p-4">
              {latestAssistantReply && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    {extra.tutorLabel}
                  </p>
                  <button
                    type="button"
                    onClick={handleSpeakReply}
                    className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
                  >
                    {isSpeaking
                      ? lang === "ru"
                        ? "⏹ Остановить"
                        : lang === "en"
                        ? "⏹ Stop"
                        : "⏹ To‘xtatish"
                      : lang === "ru"
                      ? "🔊 Озвучить"
                      : lang === "en"
                      ? "🔊 Read aloud"
                      : "🔊 Ovozli eshitish"}
                  </button>
                </div>
              )}

              <div className="space-y-2.5">
                {tutorHistory.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-3 text-sm leading-relaxed ${
                      item.role === "user"
                        ? "border-indigo-500/30 bg-indigo-950/25 text-indigo-100"
                        : "border-slate-800 bg-slate-900/80 text-slate-200"
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {item.role === "user"
                        ? lang === "ru"
                          ? "Вы"
                          : lang === "en"
                          ? "You"
                          : "Siz"
                        : "AI Tutor"}
                    </p>
                    <p className="mt-1 whitespace-pre-line">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          ref={capstoneRef}
          className="mt-10 rounded-2xl border border-indigo-500/35 bg-slate-900/75 p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                {t.capstoneBadge}
              </span>
              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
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

          <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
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

      <div className="sticky bottom-0 z-20 border-t border-slate-800/90 bg-slate-950/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={handlePrimaryCtaClick}
            className="h-12 w-full rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:bg-indigo-500 active:scale-[0.99]"
          >
            {primaryCtaLabel}
          </button>
        </div>
      </div>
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