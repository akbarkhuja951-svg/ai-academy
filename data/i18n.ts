export type LangKey = "uz" | "ru" | "en";

export const langLabels: Record<LangKey, string> = {
  uz: "UZ",
  ru: "RU",
  en: "EN",
};

export type UiDictionary = {
  homeLink: string;
  assessmentLink: string;
  badge: string;
  reassessLink: string;
  resetButton: string;
  levelPrefix: string;
  completedPrefix: string;
  modulesUnit: string;
  modulePrefix: string;
  completedBadge: string;
  openDetailsButton: string;
  closeDetailsButton: string;
  markCompletedButton: string;
  markedCompletedButton: string;
  objectiveLabel: string;
  lessonLabel: string;
  exampleLabel: string;
  practiceLabel: string;
  taskLabel: string;
  exerciseTipLabel: string;
  samplePromptLabel: string;
  copyButton: string;
  copiedButton: string;
  quizTitle: string;
  quizCorrectPrefix: string;
  quizIncorrectPrefix: string;
  capstoneBadge: string;
  capstoneTitle: string;
  capstoneSubtitle: string;
  loadTemplateButton: string;
  weeklyPlanTab: string;
  promptPackTab: string;
  projectTitleLabel: string;
  projectTitlePlaceholder: string;
  projectContentLabel: string;
  projectContentPlaceholder: string;
  saveProjectButton: string;
  copyProjectButton: string;
  projectSavedText: string;
  loadingText: string;
};

export const uiDictionaries: Record<LangKey, UiDictionary> = {
  uz: {
    homeLink: "Bosh sahifa",
    assessmentLink: "Assessment",
    badge: "O‘quv yo‘l xaritasi (MVP)",
    reassessLink: "← Darajani qayta aniqlash",
    resetButton: "Natijani tozalash va qayta boshlash",
    levelPrefix: "Tanlangan daraja:",
    completedPrefix: "Bajarildi:",
    modulesUnit: "modul",
    modulePrefix: "modul",
    completedBadge: "• Bajarilgan",
    openDetailsButton: "Dars, mashq va tekshiruv",
    closeDetailsButton: "Mashq va testni yopish",
    markCompletedButton: "Bajarildi deb belgilash",
    markedCompletedButton: "✓ Bajarildi",
    objectiveLabel: "Modul maqsadi:",
    lessonLabel: "Dars (tushuntirish):",
    exampleLabel: "Sodda misol:",
    practiceLabel: "Amaliy mashq:",
    taskLabel: "Bajariladigan vazifa:",
    exerciseTipLabel: "Amaliy mashq ko‘rsatmasi:",
    samplePromptLabel: "Sinash uchun tayyor prompt:",
    copyButton: "Nusxalash",
    copiedButton: "Nusxalandi!",
    quizTitle: "Bilimni tekshiradigan savol",
    quizCorrectPrefix: "Natija: To‘g‘ri! Modul bajarilgan sifatida saqlandi.",
    quizIncorrectPrefix: "Natija: Qayta urinib ko‘ring.",
    capstoneBadge: "Yakuniy amaliy loyiha (sayt ichida)",
    capstoneTitle:
      "O‘zingiz uchun haftalik reja yoki promptlar to‘plamini yarating",
    capstoneSubtitle:
      "Modullarda o‘rganganlaringizni mustahkamlash uchun o‘zingizga mos haftalik o‘quv/ish rejasini yoki qayta ishlatiladigan promptlar to‘plamini yozing. Natija brauzeringizda saqlanadi.",
    loadTemplateButton: "Tayyor shablonni yuklash",
    weeklyPlanTab: "1. Haftalik AI reja",
    promptPackTab: "2. Shaxsiy promptlar to‘plami",
    projectTitleLabel: "Loyiha nomi",
    projectTitlePlaceholder: "Masalan: Mening haftalik AI o‘quv va ish rejam",
    projectContentLabel: "Reja yoki promptlar matni",
    projectContentPlaceholder:
      "Bu yerga haftalik rejangizni yoki 3–5 ta shaxsiy prompt shabloningizni yozing (yoki yuqoridan «Tayyor shablonni yuklash» tugmasini bosing)...",
    saveProjectButton: "Loyihani brauzerda saqlash",
    copyProjectButton: "Loyihani nusxalash",
    projectSavedText: "✓ Loyiha saqlandi!",
    loadingText: "Yo‘l xaritasi yuklanmoqda...",
  },
  ru: {
    homeLink: "Главная",
    assessmentLink: "Оценка",
    badge: "Учебная дорожная карта (MVP)",
    reassessLink: "← Изменить уровень",
    resetButton: "Сбросить прогресс и начать заново",
    levelPrefix: "Выбранный уровень:",
    completedPrefix: "Выполнено:",
    modulesUnit: "модулей",
    modulePrefix: "модуль",
    completedBadge: "• Выполнено",
    openDetailsButton: "Урок, практика и проверка",
    closeDetailsButton: "Скрыть практику и тест",
    markCompletedButton: "Отметить выполненным",
    markedCompletedButton: "✓ Выполнено",
    objectiveLabel: "Цель модуля:",
    lessonLabel: "Урок (объяснение):",
    exampleLabel: "Простой пример:",
    practiceLabel: "Практическое упражнение:",
    taskLabel: "Задание:",
    exerciseTipLabel: "Подсказка к практике:",
    samplePromptLabel: "Готовый промпт для проверки:",
    copyButton: "Копировать",
    copiedButton: "Скопировано!",
    quizTitle: "Контрольный вопрос",
    quizCorrectPrefix: "Результат: Верно! Модуль сохранён как выполненный.",
    quizIncorrectPrefix: "Результат: Попробуйте ещё раз.",
    capstoneBadge: "Итоговый практический проект (на сайте)",
    capstoneTitle: "Создайте свой недельный план или набор промптов",
    capstoneSubtitle:
      "Закрепите материал модулей: составьте удобный недельный план обучения/работы или набор промптов. Данные сохраняются в вашем браузере.",
    loadTemplateButton: "Загрузить шаблон",
    weeklyPlanTab: "1. Недельный AI-план",
    promptPackTab: "2. Личный набор промптов",
    projectTitleLabel: "Название проекта",
    projectTitlePlaceholder: "Например: Мой недельный план обучения AI",
    projectContentLabel: "Текст плана или промптов",
    projectContentPlaceholder:
      "Напишите здесь свой недельный план или 3–5 шаблонов промптов (или нажмите «Загрузить шаблон» выше)...",
    saveProjectButton: "Сохранить в браузере",
    copyProjectButton: "Копировать проект",
    projectSavedText: "✓ Проект сохранён!",
    loadingText: "Загрузка дорожной карты...",
  },
  en: {
    homeLink: "Home",
    assessmentLink: "Assessment",
    badge: "Learning Roadmap (MVP)",
    reassessLink: "← Retake assessment",
    resetButton: "Reset progress & restart",
    levelPrefix: "Selected level:",
    completedPrefix: "Completed:",
    modulesUnit: "modules",
    modulePrefix: "module",
    completedBadge: "• Completed",
    openDetailsButton: "Lesson, practice & check",
    closeDetailsButton: "Hide practice & quiz",
    markCompletedButton: "Mark as completed",
    markedCompletedButton: "✓ Completed",
    objectiveLabel: "Module objective:",
    lessonLabel: "Lesson (explanation):",
    exampleLabel: "Simple example:",
    practiceLabel: "Practice exercise:",
    taskLabel: "Action task:",
    exerciseTipLabel: "Practice guidance:",
    samplePromptLabel: "Ready prompt to test:",
    copyButton: "Copy",
    copiedButton: "Copied!",
    quizTitle: "Knowledge check question",
    quizCorrectPrefix: "Result: Correct! Module marked as completed.",
    quizIncorrectPrefix: "Result: Try again.",
    capstoneBadge: "Final practical project (in-app)",
    capstoneTitle: "Build your weekly plan or personal prompt pack",
    capstoneSubtitle:
      "Reinforce what you learned by writing a weekly study/work plan or reusable prompt templates. Everything is saved in your browser.",
    loadTemplateButton: "Load starter template",
    weeklyPlanTab: "1. Weekly AI plan",
    promptPackTab: "2. Personal prompt pack",
    projectTitleLabel: "Project title",
    projectTitlePlaceholder: "Example: My weekly AI learning & work plan",
    projectContentLabel: "Plan or prompts content",
    projectContentPlaceholder:
      "Write your weekly plan or 3–5 prompt templates here (or click «Load starter template» above)...",
    saveProjectButton: "Save in browser",
    copyProjectButton: "Copy project",
    projectSavedText: "✓ Project saved!",
    loadingText: "Loading roadmap...",
  },
};