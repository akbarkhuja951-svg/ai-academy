import { LangKey } from "@/data/i18n";

export type GoalKey = "ai-basics" | "python-ai" | "automation";
export type LevelKey = "beginner" | "basics" | "builder";
export type ProjectType = "weekly-plan" | "prompt-pack";

export type LocalizedText = Record<LangKey, string>;
export type LocalizedStringArray = Record<LangKey, string[]>;

export type QuizItem = {
  question: LocalizedText;
  options: LocalizedStringArray;
  correctIndex: number;
  explanation: LocalizedText;
};

export type ModuleItem = {
  stepNumber: number;
  name: LocalizedText;
  objective: LocalizedText;
  lesson: LocalizedText;
  badVsGoodPrompt: {
    bad: LocalizedText;
    good: LocalizedText;
  };
  example: LocalizedText;
  practiceExercise: LocalizedText;
  task: LocalizedText;
  selfCheckCriteria: LocalizedStringArray;
  exerciseTip: LocalizedText;
  samplePrompt: LocalizedText;
  videoUrl?: string;
  quizzes: QuizItem[];
};

export type CourseRoadmap = {
  title: LocalizedText;
  subtitle: LocalizedText;
  modules: ModuleItem[];
};

export const levelLabels: Record<LevelKey, LocalizedText> = {
  beginner: {
    uz: "Noldan boshlayman (tajribam yo‘q)",
    ru: "Начинаю с нуля (без опыта)",
    en: "Starting from scratch (no experience)",
  },
  basics: {
    uz: "Boshlang‘ich tushuncham bor",
    ru: "Есть базовое понимание",
    en: "I have basic familiarity",
  },
  builder: {
    uz: "Ozroq kod / vositalar bilan ishlaganman",
    ru: "Немного работал с кодом / инструментами",
    en: "Some experience with code / tools",
  },
};

export const capstoneTemplates: Record<
  GoalKey,
  Record<ProjectType, LocalizedText>
> = {
  "ai-basics": {
    "weekly-plan": {
      uz: "Dushanba (1-kun): AI nima qila oladi va qayerda adashishini 3 ta misolda solishtirish; tekshiriladigan faktlarni ajratish.\nSeshanba (2-kun): «Menga reja tuzib ber» kabi noaniq so‘rovni vazifa + kontekst + cheklov + javob shakli bilan yaxshilash.\nChorshanba (3-kun): Rol berishni qo‘shimcha kontekst sifatida qo‘llab, 2 ta kundalik vazifa uchun aniq so‘rov tuzish.\nPayshanba (4-kun): Shubhali yoki faktli javobni tekshirish ro‘yxatini (nimani va qayerdan tekshirish) tuzish; maxfiy ma’lumot kiritmaslik.\nJuma (5-kun): Katta matndan 5 ta asosiy fikr ajratib, 3 qadamli amaliy harakat rejasiga o‘tkazish.\nShanba–Yakshanba (6–7-kun): Haftalik o‘quv rejasini yoki 3 ta qayta ishlatiladigan promptdan iborat to‘plamni yakunlash va sinash.",
      ru: "Понедельник (День 1): Сравнить возможности и ошибки ИИ на 3 примерах; выделить факты для проверки.\nВторник (День 2): Улучшить расплывчатый запрос «Составь план», добавив задачу, контекст, ограничения и формат ответа.\nСреда (День 3): Использовать роль как дополнительный контекст и составить 2 чётких запроса для повседневных задач.\nЧетверг (День 4): Составить чек-лист проверки спорных/фактических ответов (что и где проверять); не вводить конфиденциальные данные.\nПятница (День 5): Выделить 5 главных мыслей из длинного текста и перевести их в 3 шага действий.\nСуббота–Воскресенье (Дни 6–7): Завершить и проверить недельный план обучения или набор из 3 переиспользуемых промптов.",
      en: "Monday (Day 1): Compare AI strengths and errors on 3 examples; identify factual claims to verify.\nTuesday (Day 2): Upgrade a vague prompt like «Make a plan» with task, context, constraints, and output format.\nWednesday (Day 3): Use role as added context and write 2 clear prompts for everyday tasks.\nThursday (Day 4): Build a verification checklist (what and where to check); avoid sensitive data.\nFriday (Day 5): Distill 5 key points from a long text and turn them into 3 action steps.\nSaturday–Sunday (Days 6–7): Finish and test your weekly study plan or a pack of 3 reusable prompts.",
    },
    "prompt-pack": {
      uz: "1. Reja va tartib prompti: «Menga 7 kunlik o‘quv rejasini tuzib ber. Kontekst: men AI asoslarini o‘rganayotgan boshlovchiman, kuniga 40 daqiqa vaqtim bor. Cheklov: murakkab texnik atamalarsiz, har kungi vazifa aniq bo‘lsin. Javob shakli: Kun — Mavzu — Amaliy mashq ustunlaridan iborat jadval.»\n2. Xulosa va tekshiruv prompti: «Quyidagi matndan 5 ta asosiy fikrni ajrat, keyin qaysi 2 ta fikrni ishonchli manbadan tekshirish kerakligini alohida ko‘rsat: [matnni shu yerga qo‘ying]»\n3. Kundalik vazifa prompti: «Quyidagi vazifalar ro‘yxatini (shaxsiy/maxfiy ma’lumotlarsiz) Muhim / O‘rtacha / Keyinroq guruhlariga bo‘lib, bugun boshlanadigan 1-ishni ko‘rsat: [vazifalar ro‘yxati]»",
      ru: "1. Промпт для плана: «Составь учебный план на 7 дней. Контекст: я новичок в основах ИИ, есть 40 минут в день. Ограничения: без сложных терминов, конкретное задание на каждый день. Формат: таблица со столбцами День — Тема — Практика.»\n2. Промпт для резюме и проверки: «Выдели 5 главных мыслей из текста ниже и отдельно укажи, какие 2 утверждения нужно проверить по надёжному источнику: [вставьте текст]»\n3. Промпт для задач: «Раздели список задач (без личных и конфиденциальных данных) на Важно / Средне / Позже и покажи задачу №1 на сегодня: [список задач]»",
      en: "1. Planning prompt: «Create a 7-day study plan. Context: I’m learning AI basics from scratch with 40 minutes/day. Constraints: avoid heavy jargon, keep each day’s task concrete. Format: table with columns Day — Topic — Practice.»\n2. Summary & check prompt: «Extract 5 key points from the text below, then list which 2 claims should be verified against a reliable source: [paste text]»\n3. Task triage prompt: «Group this task list (no personal or sensitive data) into High / Medium / Later and highlight task #1 to start today: [task list]»",
    },
  },
  "python-ai": {
    "weekly-plan": {
      uz: "1-kun (Dushanba): `greet_learner(name, level)` funksiyasini yozib, 3 xil qiymat bilan terminalda tekshirish.\n2-kun (Chorshanba): `tasks.json` faylini UTF-8 formatda o‘qish va yangi element qo‘shib saqlash.\n3-kun (Juma): `.env` dan API kalit o‘qish va bo‘sh kirishni tekshiradigan skript skeletini yig‘ish.\n4-kun (Yakshanba): Matn kiritilganda 3 bandli xulosa chiqaruvchi mini-skriptni yakunlash.",
      ru: "День 1 (Понедельник): Написать функцию `greet_learner(name, level)` и проверить в терминале на 3 значениях.\nДень 2 (Среда): Прочитать `tasks.json` в UTF-8, добавить новый элемент и сохранить.\nДень 3 (Пятница): Собрать скелет скрипта с чтением API-ключа из `.env` и проверкой пустого ввода.\nДень 4 (Воскресенье): Завершить мини-скрипт, выдающий краткую сводку из 3 пунктов.",
      en: "Day 1 (Monday): Write `greet_learner(name, level)` and test it in the terminal with 3 inputs.\nDay 2 (Wednesday): Read `tasks.json` in UTF-8, append a new item, and save.\nDay 3 (Friday): Build a script skeleton reading an API key from `.env` and checking empty input.\nDay 4 (Sunday): Finish a mini-script that returns a 3-point summary for input text.",
    },
    "prompt-pack": {
      uz: "1. Funksiya yozish prompti: «Python’da ism va darajani qabul qilib, mos salomlashuv qaytaradigan sodda funksiya yoz va har qatorini izohla.»\n2. JSON skript prompti: «Python’da UTF-8 kodlash bilan JSON faylni o‘qib, yangi yozuv qo‘shadigan qisqa namuna kod ber.»\n3. Kod tekshirish prompti: «Quyidagi Python kodimda bo‘sh kirish yoki fayl topilmaganda xato chiqmasligi uchun qanday tekshiruv qo‘shay?»",
      ru: "1. Промпт для функции: «Напиши простую функцию на Python, которая принимает имя и уровень и возвращает приветствие, с пояснением каждой строки.»\n2. Промпт для JSON: «Дай короткий пример кода на Python, читающий JSON в UTF-8 и добавляющий новую запись.»\n3. Промпт для проверки кода: «Какие проверки добавить в мой код на Python при пустом вводе или отсутствии файла?»",
      en: "1. Function prompt: «Write a simple Python function taking name and level and returning a tailored greeting, explaining each line.»\n2. JSON script prompt: «Give a short Python example reading a JSON file in UTF-8 and appending a new item.»\n3. Code review prompt: «What checks should I add to my Python script for empty input or a missing file?»",
    },
  },
  automation: {
    "weekly-plan": {
      uz: "1-kun (Dushanba): Kundalik 1 ta jarayon uchun Trigger -> Kirish -> AI -> Natija sxemasini yozish.\n2-kun (Chorshanba): 5 ta namuna xabarni O‘tkazish va Filtrlash guruhlariga ajratish.\n3-kun (Juma): Murojaatlarni Savol / Muammo / Taklifga ajratuvchi qat’iy formatli prompt tuzish.\n4-kun (Yakshanba): Ssenariyni oddiy, uzun va bo‘sh kirish bilan 3 ta test holatida sinash.",
      ru: "День 1 (Понедельник): Описать схему Триггер -> Вход -> ИИ -> Результат для одного ежедневного процесса.\nДень 2 (Среда): Разделить 5 примеров сообщений на группы Пропустить и Отфильтровать.\nДень 3 (Пятница): Составить промпт со строгим форматом для классификации на Вопрос / Проблема / Предложение.\nДень 4 (Воскресенье): Проверить сценарий на 3 тестах: обычный, длинный и пустой ввод.",
      en: "Day 1 (Monday): Map Trigger -> Input -> AI -> Output for one recurring daily workflow.\nDay 2 (Wednesday): Split 5 sample messages into Pass and Filter buckets.\nDay 3 (Friday): Write a strict-format prompt classifying messages into Question / Issue / Idea.\nDay 4 (Sunday): Test the workflow across 3 cases: normal, long, and empty input.",
    },
    "prompt-pack": {
      uz: "1. Sxema tuzish prompti: «Yangi murojaat kelganda uni qabul qilib, qisqa xulosa chiqaradigan 4 bosqichli avtomatlashtirish sxemasini yoz.»\n2. Filtrlash qoidasi prompti: «Kiruvchi xabarlardan bo‘sh yoki keraksiz matnlarni ajratib olish uchun 3 ta oddiy filtr qoidasi tuz.»\n3. Tasniflash prompti: «Murojaatni Savol, Muammo yoki Taklif turiga ajratib, bir xil qolipda qisqa javob qoralamasi ber.»",
      ru: "1. Промпт для схемы: «Опиши 4-шаговую схему автоматизации, которая принимает новое обращение и формирует краткое резюме.»\n2. Промпт для фильтрации: «Придумай 3 простых правила фильтрации, чтобы отсеивать пустые или нерелевантные сообщения.»\n3. Промпт для классификации: «Раздели обращение на Вопрос, Проблему или Предложение и дай черновик ответа в едином формате.»",
      en: "1. Workflow prompt: «Write a 4-step automation flow that receives a new inquiry and outputs a concise summary.»\n2. Filtering prompt: «Create 3 simple filter rules to screen out empty or irrelevant incoming messages.»\n3. Triage prompt: «Classify an inquiry as Question, Issue, or Idea and return a short draft reply in a fixed format.»",
    },
  },
};

export const roadmaps: Record<GoalKey, CourseRoadmap> = {
  "ai-basics": {
    title: {
      uz: "AI Asoslari va Amaliy Prompt / Ish oqimlari",
      ru: "Основы ИИ и практические промпты / процессы",
      en: "AI Foundations & Practical Prompts / Workflows",
    },
    subtitle: {
      uz: "Kundalik o‘qish va ish vazifalarida AI’ni to‘g‘ri tushunish, aniq so‘rov berish, xavfsiz tekshirish va muntazam ish tartibiga kiritish.",
      ru: "Понимание ИИ, точные запросы, безопасная проверка и регулярный рабочий порядок для повседневных задач.",
      en: "Understanding AI, clear prompts, safe verification, and repeatable daily workflows.",
    },
    modules: [
      {
        stepNumber: 1,
        name: {
          uz: "AI nima qila oladi va qayerda adashadi?",
          ru: "Что умеет ИИ и где он ошибается?",
          en: "What can AI do and where does it make mistakes?",
        },
        objective: {
          uz: "Dars oxirida o‘quvchi AI matn yaratishi, ma’lumotni umumlashtirishi va g‘oya berishini tushunadi hamda AI ishonchli ohangda xato javob berishi mumkinligini bilib, javobning qaysi qismini tekshirish kerakligini ajrata oladi.",
          ru: "К концу урока ученик понимает, что ИИ создаёт тексты, обобщает информацию и даёт идеи, знает о возможности уверенных ошибок и умеет выделять, что нужно проверить.",
          en: "By the end of the lesson, learners understand AI drafts text, summarizes information, and generates ideas, know it can state errors confidently, and identify what needs verification.",
        },
        lesson: {
          uz: "AI matn yaratish, uzun ma’lumotni qisqartirib umumlashtirish va ilk g‘oyalar berishda juda foydali yordamchi. Lekin u har doim ham to‘g‘ri fakt aytavermaydi — ba’zida ishonchli va silliq ohangda xato ma’lumot yoki noaniq tafsilot berishi mumkin. Shuning uchun javobdagi umumiy g‘oya bilan tekshirilishi shart bo‘lgan aniq da’vo/faktni ajratish kerak.",
          ru: "ИИ хорошо помогает писать черновики, сжимать информацию и предлагать идеи. Но он не всегда выдаёт точные факты — иногда может уверенно ошибиться или добавить неточность. Поэтому важно отделять общие идеи от конкретных утверждений, требующих проверки.",
          en: "AI is great for drafting text, summarizing information, and brainstorming. Yet it does not guarantee factual accuracy—sometimes it states errors or guesses with a confident tone. Separate general ideas from specific claims that require checking.",
        },
        badVsGoodPrompt: {
          bad: {
            uz: "Yomon so‘rov: «AI haqida hamma narsani aytib ber.»",
            ru: "Слабый запрос: «Расскажи всё об ИИ.»",
            en: "Weak prompt: «Tell me everything about AI.»",
          },
          good: {
            uz: "Yaxshilangan so‘rov: «AI matn yaratish, umumlashtirish va g‘oya berishda qanday yordam berishini 3 qisqa bandda yoz, keyin AI adashishi mumkin bo‘lgan 2 holatni va ularni qanday tekshirishni ko‘rsat.»",
            ru: "Улучшенный запрос: «Опиши в 3 коротких пунктах, как ИИ помогает с текстом, резюме и идеями, а затем укажи 2 случая возможных ошибок и как их проверить.»",
            en: "Improved prompt: «Explain in 3 short bullets how AI helps with writing, summaries, and ideas, then list 2 error-prone cases and how to verify them.»",
          },
        },
        example: {
          uz: "AI sizga o‘quv mavzusi bo‘yicha 4 ta g‘oya va 1 ta aniq sana/statistika beradi. G‘oyalarni qoralama sifatida olib, sana va statistikani ishonchli manbadan tekshirasiz.",
          ru: "ИИ даёт 4 идеи по теме учёбы и 1 конкретную дату/статистику. Идеи берёте как черновик, а дату и статистику проверяете по надёжному источнику.",
          en: "AI gives 4 study ideas and 1 specific date/statistic. You treat the ideas as a draft and verify the date/statistic against a trusted source.",
        },
        practiceExercise: {
          uz: "Bitta savolni AI’ga bering, javobni o‘qing va javobning qaysi qismini (sana, raqam, nom yoki qat’iy da’voni) tekshirish kerakligini ajratib yozing.",
          ru: "Задайте один вопрос ИИ, прочитайте ответ и выпишите, какую часть ответа (дату, цифру, имя или утверждение) нужно проверить.",
          en: "Ask AI one question, read the response, and write down which part (date, number, name, or claim) needs verification.",
        },
        task: {
          uz: "AI’dan 1 ta savolga javob oling va javobdagi «tekshirilishi kerak bo‘lgan qism»ni hamda «qayerdan tekshirish»ni 2 bandda yozing.",
          ru: "Получите ответ ИИ на 1 вопрос и в 2 пунктах запишите: «что нужно проверить» и «где проверить».",
          en: "Get an AI answer to 1 question and write 2 points: «what to check» and «where to verify it».",
        },
        selfCheckCriteria: {
          uz: [
            "AI matn yaratish, umumlashtirish va g‘oya berishini to‘g‘ri ajrata oldimmi?",
            "AI ishonchli ohangda ham adashishi mumkinligini hisobga oldimmi?",
            "Javobning aynan qaysi qismini tekshirish kerakligini aniq ko‘rsatdimmi?",
          ],
          ru: [
            "Смог ли я выделить помощь ИИ в создании текста, обобщении и идеях?",
            "Учёл ли я, что ИИ может ошибаться даже при уверенном тоне?",
            "Точно ли указал, какую именно часть ответа нужно проверить?",
          ],
          en: [
            "Did I distinguish AI’s help with drafting, summarizing, and ideas?",
            "Did I account for AI making mistakes even with a confident tone?",
            "Did I clearly identify which specific part of the answer needs checking?",
          ],
        },
        exerciseTip: {
          uz: "Javobdagi har bir gapni emas, avvalo fakt, raqam, sana va qat’iy xulosalarni ajratib tekshiring.",
          ru: "Проверяйте в первую очередь факты, цифры, даты и категоричные утверждения, а не всё подряд.",
          en: "Focus verification on facts, numbers, dates, and strong claims rather than every word.",
        },
        samplePrompt: {
          uz: "«Mavzuni tez o‘zlashtirish» bo‘yicha 3 ta g‘oya va 2 ta aniq misol yoz. Javob oxirida qaysi joylarni manbadan tekshirish kerakligini alohida ko‘rsat.",
          ru: "Напиши 3 идеи и 2 конкретных примера по теме «Быстрое освоение материала». В конце отдельно укажи, какие места нужно проверить по источнику.",
          en: "Write 3 ideas and 2 concrete examples on «Fast topic learning». At the end, note which parts should be checked against a source.",
        },
        videoUrl: "",
        quizzes: [
          {
            question: {
              uz: "AI qaysi vazifalarda eng yaxshi yordamchi bo‘la oladi?",
              ru: "В каких задачах ИИ лучше всего выступает помощником?",
              en: "Where is AI most helpful as a day-to-day assistant?",
            },
            options: {
              uz: [
                "Matn yaratish, ma’lumotni umumlashtirish va g‘oya berishda",
                "Muhim faktlarni tekshirmasdan har doim yakuniy haqiqatni aytishda",
                "Faqat dasturlash kodini kompyuterga o‘rnatishda",
              ],
              ru: [
                "В создании текстов, обобщении информации и поиске идей",
                "В том, чтобы всегда выдавать истину без проверки фактов",
                "Только в установке программ на компьютер",
              ],
              en: [
                "Drafting text, summarizing information, and generating ideas",
                "Always stating final truth without checking facts",
                "Only installing software on a computer",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! AI matn yozish, xulosa chiqarish va g‘oya berishda tez yordam beradi, lekin faktlarni tekshirish o‘quvchida qoladi.",
              ru: "Верно! ИИ быстро помогает с текстами, резюме и идеями, а проверка фактов остаётся за пользователем.",
              en: "Correct! AI speeds up drafting, summarizing, and ideation, while factual verification stays with you.",
            },
          },
          {
            question: {
              uz: "AI javobi ishonchli va silliq ohangda yozilgan bo‘lsa, nima qilish kerak?",
              ru: "Что делать, если ответ ИИ написан уверенным и гладким тоном?",
              en: "What should you do when an AI response uses a confident, smooth tone?",
            },
            options: {
              uz: [
                "Ishonchli ohangga qaramay, muhim faktlarni tekshirish kerak",
                "Hech narsani tekshirmasdan darhol ishonish kerak",
                "Javobni faqat uzunligi uchun rad etish kerak",
              ],
              ru: [
                "Несмотря на уверенный тон, проверить важные факты",
                "Поверить сразу без какой-либо проверки",
                "Отклонить ответ только из-за длины",
              ],
              en: [
                "Verify important facts despite the confident tone",
                "Trust it immediately without any check",
                "Reject it solely because of its length",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Ravon va ishonchli gapirish modelning xato qilmasligini anglatmaydi.",
              ru: "Верно! Уверенный и гладкий стиль не гарантирует фактической точности.",
              en: "Correct! Confident, fluent phrasing does not guarantee factual accuracy.",
            },
          },
          {
            question: {
              uz: "AI bergan javobda qaysi qismni tekshirish eng muhim?",
              ru: "Какую часть ответа ИИ важнее всего проверить?",
              en: "Which part of an AI answer is most important to verify?",
            },
            options: {
              uz: [
                "Aniq sana, raqam, statistika va muhim faktik da’volarni",
                "Faqat tinish belgilarini",
                "Faqat javobning necha soniyada chiqqanini",
              ],
              ru: [
                "Конкретные даты, цифры, статистику и важные факты",
                "Только знаки препинания",
                "Только время генерации ответа",
              ],
              en: [
                "Specific dates, numbers, statistics, and key factual claims",
                "Only punctuation marks",
                "Only how many seconds it took to generate",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Raqamlar, sanalar va faktik da’volar adashish ehtimoli eng yuqori bo‘lgan joylardir.",
              ru: "Верно! Именно в датах, цифрах и фактах чаще всего встречаются неточности.",
              en: "Correct! Dates, numbers, and factual claims are where inaccuracies most often appear.",
            },
          },
        ],
      },
      {
        stepNumber: 2,
        name: {
          uz: "Aniq topshiriq berish",
          ru: "Постановка чёткой задачи",
          en: "Giving a clear assignment",
        },
        objective: {
          uz: "Dars oxirida o‘quvchi vazifa, kontekst, cheklov va javob shaklini ko‘rsatgan aniq so‘rov tuza oladi hamda “rol berish”ni sehrli usul emas, balki qo‘shimcha kontekst sifatida to‘g‘ri qo‘llay oladi.",
          ru: "К концу урока ученик умеет составлять чёткий запрос с задачей, контекстом, ограничениями и форматом ответа, а также воспринимает роль как дополнительный контекст, а не «волшебный приём».",
          en: "By the end of the lesson, learners write clear prompts specifying task, context, constraints, and output format, and treat role-setting as added context rather than a magic trick.",
        },
        lesson: {
          uz: "Noaniq so‘rov noaniq natija beradi. Yaxshi topshiriqda 4 narsa bo‘ladi: vazifa (nima kerak), kontekst (kim uchun va qanday vaziyatda), cheklov (nima mumkin emas yoki qancha hajmda) va javob shakli (jadval, ro‘yxat, qisqa bandlar). “Rol berish” (masalan, “o‘quv metodisti sifatida”) sehrli usul emas — u faqat javob ohangi va nuqtai nazarini aniqlashtiruvchi qo‘shimcha kontekstdir.",
          ru: "Расплывчатый запрос даёт размытый ответ. В чёткой задаче есть 4 элемента: задача, контекст (для кого и при каких условиях), ограничения (рамки и запреты) и формат ответа (таблица, список, пункты). Роль — это не «волшебная палочка», а дополнительный контекст, задающий ракурс и тон.",
          en: "Vague prompts lead to vague answers. A clear prompt includes 4 elements: task, context (who and situation), constraints (limits/rules), and output format (table, list, bullets). A role is not a magic trick—it is extra context shaping perspective and tone.",
        },
        badVsGoodPrompt: {
          bad: {
            uz: "Yomon so‘rov: «Menga reja tuzib ber.»",
            ru: "Слабый запрос: «Составь мне план.»",
            en: "Weak prompt: «Make me a plan.»",
          },
          good: {
            uz: "Yaxshilangan so‘rov: «Menga 1 haftalik o‘quv rejasini tuzib ber. Kontekst: men AI asoslarini o‘rganayotgan boshlovchiman, har kuni 30 daqiqa vaqtim bor. Cheklov: ortiqcha atamalarsiz, har kungi vazifa 1 tadan bo‘lsin. Javob shakli: Kun — Mavzu — Vazifa jadvali. (Rol konteksti: o‘quv metodisti kabi tushuntir.)»",
            ru: "Улучшенный запрос: «Составь план обучения на 1 неделю. Контекст: я новичок в основах ИИ, по 30 минут в день. Ограничения: без лишних терминов, 1 задание в день. Формат: таблица День — Тема — Задание. (Контекст роли: объясняй как методист.)»",
            en: "Improved prompt: «Create a 1-week study plan. Context: I’m a beginner in AI basics with 30 minutes/day. Constraints: no heavy jargon, 1 task per day. Format: table with Day — Topic — Task. (Role context: explain like a learning coach.)»",
          },
        },
        example: {
          uz: "«Menga reja tuzib ber» o‘rniga kimga, qancha muddatga va qanday ko‘rinishda kerakligini aytsangiz, javob darhol amaliy jadvalga aylanadi.",
          ru: "Вместо «Составь мне план» указав для кого, на какой срок и в каком виде он нужен, вы сразу получаете готовую таблицу.",
          en: "Instead of «Make me a plan», specifying audience, timeframe, and format turns the output into a ready-to-use schedule.",
        },
        practiceExercise: {
          uz: "«Menga reja tuzib ber.» so‘rovini oling va unga vazifa, kontekst (kim uchun, qancha muddatga), cheklov va javob shaklini qo‘shib yaxshilang.",
          ru: "Возьмите запрос «Составь мне план» и улучшите его, добавив задачу, контекст (для кого и на какой срок), ограничения и формат ответа.",
          en: "Take «Make me a plan» and improve it by adding task, context (who and timeframe), constraints, and output format.",
        },
        task: {
          uz: "Noaniq so‘rovni («Menga reja tuzib ber.») 4 element (vazifa, kontekst, cheklov, javob shakli) bilan qayta yozing.",
          ru: "Перепишите запрос «Составь мне план» с 4 элементами: задача, контекст, ограничения и формат ответа.",
          en: "Rewrite «Make me a plan» with 4 elements: task, context, constraints, and output format.",
        },
        selfCheckCriteria: {
          uz: [
            "So‘rovda vazifa, kontekst, cheklov va javob shakli aniq ko‘rsatilganmi?",
            "«Menga reja tuzib ber»ga qaraganda ancha aniqroq bo‘ldimi?",
            "Rol berishni sehr emas, qo‘shimcha kontekst deb tushundimmi?",
          ],
          ru: [
            "Указаны ли в запросе задача, контекст, ограничения и формат ответа?",
            "Стал ли запрос заметно конкретнее, чем «Составь мне план»?",
            "Понял ли я роль как дополнительный контекст, а не магию?",
          ],
          en: [
            "Does the prompt state task, context, constraints, and output format?",
            "Is it noticeably clearer than «Make me a plan»?",
            "Do I treat role as added context rather than magic?",
          ],
        },
        exerciseTip: {
          uz: "Avval «Kim uchun, qancha muddatga, qanday ko‘rinishda?» degan 3 savolga javob yozing, keyin so‘rovni jamlang.",
          ru: "Сначала ответьте на 3 вопроса: «Для кого, на какой срок и в каком виде?», затем соберите запрос.",
          en: "Answer «Who for, what timeframe, and what format?» first, then assemble the prompt.",
        },
        samplePrompt: {
          uz: "Menga 5 kunlik o‘quv rejasini tuzib ber. Kontekst: boshlovchi o‘quvchi, kuniga 30 daqiqa. Cheklov: qisqa va sodda tilda bo‘lsin. Javob shakli: 5 qatorli jadval.",
          ru: "Составь план обучения на 5 дней. Контекст: начинающий ученик, 30 минут в день. Ограничения: кратко и простым языком. Формат: таблица из 5 строк.",
          en: "Create a 5-day study plan. Context: beginner learner, 30 minutes/day. Constraints: keep it short and simple. Format: 5-row table.",
        },
        videoUrl: "",
        quizzes: [
          {
            question: {
              uz: "«Menga reja tuzib ber.» so‘rovi qaysi so‘rovga qaraganda ancha yaxshi?",
              ru: "Какой запрос лучше, чем просто «Составь мне план»?",
              en: "Which prompt is better than just «Make me a plan»?",
            },
            options: {
              uz: [
                "«Menga 7 kunlik o‘quv rejasini (boshlovchi uchun, kuniga 30 daqiqa, qisqa bandlar bilan) jadval ko‘rinishida tuzib ber»",
                "«Reja tuzib ber, tezroq bo‘lsin»",
                "«Yaxshi narsa yozib ber»",
              ],
              ru: [
                "«Составь план обучения на 7 дней (для новичка, 30 минут в день, короткие пункты) в виде таблицы»",
                "«Составь план, побыстрее»",
                "«Напиши что-нибудь хорошее»",
              ],
              en: [
                "«Create a 7-day study plan (for a beginner, 30 min/day, short bullets) as a table»",
                "«Make a plan, make it fast»",
                "«Write something good»",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Muddat, daraja/kontekst, cheklov va jadval formati aniq aytilgani uchun natija ancha aniq chiqadi.",
              ru: "Верно! Указаны срок, контекст, ограничения и формат таблицы — результат будет намного точнее.",
              en: "Correct! Specifying timeframe, context, constraints, and table format yields a much clearer output.",
            },
          },
          {
            question: {
              uz: "Promptda «rol berish» (masalan, metodist yoki muharrir sifatida) nima hisoblanadi?",
              ru: "Чем является «задание роли» (например, методист или редактор) в промпте?",
              en: "What is «setting a role» (such as learning coach or editor) in a prompt?",
            },
            options: {
              uz: [
                "Javobning uslubi va nuqtai nazarini aniqlashtiruvchi qo‘shimcha kontekst",
                "Xatolarni 100% yo‘qotadigan sehrli usul",
                "Faqat so‘rovni uzaytirish uchun keraksiz qism",
              ],
              ru: [
                "Дополнительный контекст, задающий стиль и ракурс ответа",
                "Волшебный приём, на 100% исключающий ошибки",
                "Лишняя часть только для длины запроса",
              ],
              en: [
                "Additional context that shapes tone and perspective",
                "A magic trick that eliminates 100% of errors",
                "Filler just to make the prompt longer",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Rol — bu qo‘shimcha kontekst; u sehrli usul emas va javobni baribir tekshirish kerak.",
              ru: "Верно! Роль — это дополнительный контекст, а не магия; ответ всё равно стоит проверять.",
              en: "Correct! A role is added context, not magic—you should still review the output.",
            },
          },
          {
            question: {
              uz: "Qaysi variantda «javob shakli» (format) aniq ko‘rsatilgan?",
              ru: "В каком варианте чётко указан «формат ответа»?",
              en: "Which option clearly specifies the «output format»?",
            },
            options: {
              uz: [
                "«Javobni 4 ta qisqa banddan iborat ro‘yxat ko‘rinishida ber»",
                "«Bugun kechqurun uchun»",
                "«Foydali bo‘lsin»",
              ],
              ru: [
                "«Дай ответ в виде списка из 4 коротких пунктов»",
                "«На сегодняшний вечер»",
                "«Чтобы было полезно»",
              ],
              en: [
                "«Give the answer as a 4-bullet list»",
                "«For this evening»",
                "«Make it useful»",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Ro‘yxat, jadval yoki qisqa bandlar soni javob shaklini aniq belgilaydi.",
              ru: "Верно! Список, таблица или число пунктов задают конкретный формат ответа.",
              en: "Correct! A list, table, or bullet count defines a concrete output format.",
            },
          },
        ],
      },
      {
        stepNumber: 3,
        name: {
          uz: "AI javobini tekshirish va xavfsiz foydalanish",
          ru: "Проверка ответа ИИ и безопасное использование",
          en: "Verifying AI output & safe usage",
        },
        objective: {
          uz: "Dars oxirida o‘quvchi muhim faktlarni ishonchli manbadan tekshiradi, maxfiy ma’lumotlarni kiritmaydi va AI javobini tayyor haqiqat deb qabul qilmaydi.",
          ru: "К концу урока ученик проверяет важные факты по надёжному источнику, не вводит конфиденциальные данные и не воспринимает ответ ИИ как готовую истину.",
          en: "By the end of the lesson, learners check important facts against reliable sources, avoid entering sensitive data, and do not treat AI output as ready-made truth.",
        },
        lesson: {
          uz: "AI bilan ishlashda ikki asosiy qoidaga amal qiling: (1) parol, pasport/hujjat ma’lumotlari, karta raqamlari, shaxsiy aloqa ma’lumotlari yoki maxfiy ish hujjatlarini kiritmang; (2) AI bergan fakt, qoida yoki tavsiyani tayyor haqiqat deb qabul qilmang — xatolari bo‘lishi mumkinligini yodda tutib, ishonchli manbadan tekshiring.",
          ru: "Соблюдайте два главных правила: 1) не вводите пароли, документы, карты, личные контакты или конфиденциальные рабочие данные; 2) не принимайте ответ ИИ за готовую истину — учитывайте риск ошибок и проверяйте по надёжному источнику.",
          en: "Follow two core rules: (1) do not enter passwords, IDs, card numbers, personal contact info, or confidential work data; (2) do not treat AI output as final truth—expect possible errors and verify via a reliable source.",
        },
        badVsGoodPrompt: {
          bad: {
            uz: "Xavfli so‘rov: «Mening pasport/karta ma’lumotim va ishxonadagi maxfiy jadval shu yerda — buni tahlil qilib, qonuniy jihatdan 100% to‘g‘ri yoki noto‘g‘riligini ayt.»",
            ru: "Опасный запрос: «Вот мои данные документа/карты и конфиденциальная таблица с работы — проанализируй и скажи, на 100% ли это законно.»",
            en: "Risky prompt: «Here is my ID/card info and a confidential work spreadsheet—analyze it and tell me if it is 100% legally valid.»",
          },
          good: {
            uz: "Xavfsiz so‘rov: «Quyidagi umumiy matnda (shaxsiy va maxfiy ma’lumotlarsiz) qanday asosiy shartlar borligini 3 bandda ko‘rsat; keyin men bu bandlarni rasmiy manbadan tekshiraman: [umumiy matn]»",
            ru: "Безопасный запрос: «Укажи в 3 пунктах основные условия из общего текста ниже (без личных и конфиденциальных данных); затем я проверю их по официальному источнику: [общий текст]»",
            en: "Safe prompt: «List the key terms in the general text below (with no personal or sensitive data) in 3 bullets; I will then verify them via an official source: [general text]»",
          },
        },
        example: {
          uz: "AI «bu qoida barcha holatlarda bir xil ishlaydi» desa, siz uni ishonchli manbadan tekshirasiz va istisno holatlar bor-yo‘qligini aniqlaysiz.",
          ru: "Если ИИ пишет, что «правило работает во всех случаях одинаково», вы сверяете это по надёжному источнику и проверяете исключения.",
          en: "If AI claims «this rule works the same in every case», you check a reliable source to see if exceptions apply.",
        },
        practiceExercise: {
          uz: "Xatolari yoki noaniqliklari bo‘lishi mumkin bo‘lgan qisqa javobni oling (masalan, umumiy maslahat yoki faktli gap), undagi shubhali joyni toping va qaysi manbadan tekshirish kerakligini yozing.",
          ru: "Возьмите короткий ответ с возможными неточностями (например, общий совет или факт), найдите сомнительное место и напишите, где его проверить.",
          en: "Take a short answer that may contain errors or gaps (e.g., general advice or a factual statement), spot a questionable part, and note where to verify it.",
        },
        task: {
          uz: "Shubhali yoki tekshirilishi kerak bo‘lgan javobni tahlil qilib: 1) maxfiy ma’lumot yo‘qligiga ishonch hosil qiling, 2) nimani va qayerdan tekshirishni yozing.",
          ru: "Проверьте сомнительный ответ: 1) убедитесь, что нет конфиденциальных данных, 2) запишите, что и где проверить.",
          en: "Review a questionable response: 1) ensure no sensitive data is included, 2) note what and where to verify.",
        },
        selfCheckCriteria: {
          uz: [
            "So‘rovga shaxsiy yoki maxfiy ma’lumot kiritmaslik qoidasiga amal qildimmi?",
            "AI javobini tayyor haqiqat deb qabul qilmasdan, tekshirish kerakligini belgiladimmi?",
            "Tekshirish manbasini aniq ko‘rsata oldimmi?",
          ],
          ru: [
            "Соблюдал ли я правило не вводить личные и конфиденциальные данные?",
            "Не принял ли я ответ за готовую истину и отметил ли, что нужно проверить?",
            "Смог ли я указать источник для проверки?",
          ],
          en: [
            "Did I avoid entering personal or sensitive data?",
            "Did I avoid treating the output as ready-made truth and mark items to check?",
            "Did I identify a clear source to verify against?",
          ],
        },
        exerciseTip: {
          uz: "«Tayyor haqiqat» emas, «tekshiriladigan qoralama» deb qarang va shaxsiy/maxfiy ma’lumotlarni aslo kiritmang.",
          ru: "Смотрите на ответ как на «черновик для проверки», а не на готовую истину, и не вводите конфиденциальные данные.",
          en: "Treat outputs as «drafts to verify» rather than final truth, and never enter sensitive data.",
        },
        samplePrompt: {
          uz: "Quyidagi matndagi (shaxsiy ma’lumotlarsiz) asosiy fikrlarni 3 bandda umumlashtir va qaysi 2 ta da’voni ishonchli manbadan tekshirish kerakligini ayt: [matn]",
          ru: "Обобщи в 3 пунктах главные мысли текста ниже (без личных данных) и укажи, какие 2 утверждения нужно проверить по надёжному источнику: [текст]",
          en: "Summarize key points from the text below (no personal data) in 3 bullets and note which 2 claims need verification from a reliable source: [text]",
        },
        videoUrl: "",
        quizzes: [
          {
            question: {
              uz: "AI’ga qanday ma’lumotlarni kiritish xavfli hisoblanadi?",
              ru: "Какие данные опасно вводить в ИИ?",
              en: "Which data is unsafe to enter into AI?",
            },
            options: {
              uz: [
                "Parol, shaxsiy hujjat/karta ma’lumotlari va maxfiy ish ma’lumotlarini",
                "O‘quv rejasi uchun umumiy mavzu nomlarini",
                "Mashq uchun olingan ochiq matn parchasini",
              ],
              ru: [
                "Пароли, данные документов/карт и конфиденциальные рабочие данные",
                "Общие названия тем для учебного плана",
                "Открытый фрагмент текста для упражнения",
              ],
              en: [
                "Passwords, ID/card details, and confidential work data",
                "General topic names for a study plan",
                "An open text excerpt used for practice",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Maxfiy va shaxsiy ma’lumotlarni AI’ga kiritmaslik xavfsizlikning asosiy shartidir.",
              ru: "Верно! Не вводить конфиденциальные и личные данные — базовое правило безопасности.",
              en: "Correct! Not entering confidential or personal data is a core safety rule.",
            },
          },
          {
            question: {
              uz: "Nima uchun AI javobini «tayyor haqiqat» deb qabul qilmaslik kerak?",
              ru: "Почему нельзя воспринимать ответ ИИ как «готовую истину»?",
              en: "Why shouldn’t you treat an AI answer as «ready-made truth»?",
            },
            options: {
              uz: [
                "Chunki AI xato yoki noaniq ma’lumot berishi mumkin, muhim faktlarni ishonchli manbadan tekshirish kerak",
                "Chunki AI faqat qisqa javob beradi",
                "Chunki AI o‘zbekcha savollarni tushunmaydi",
              ],
              ru: [
                "Потому что ИИ может ошибаться и выдавать неточности — важные факты нужно проверять по надёжному источнику",
                "Потому что ИИ даёт только короткие ответы",
                "Потому что ИИ не понимает вопросы на русском",
              ],
              en: [
                "Because AI can make mistakes or give inaccuracies—important facts should be checked against a reliable source",
                "Because AI only gives short answers",
                "Because AI cannot understand questions",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Javobni ishonchli manba bilan solishtirish noto‘g‘ri qarorlarning oldini oladi.",
              ru: "Верно! Сверка с надёжным источником помогает избежать ошибок в решениях.",
              en: "Correct! Checking against a reliable source helps prevent mistakes.",
            },
          },
          {
            question: {
              uz: "Xatolari bo‘lishi mumkin bo‘lgan javobni tekshirishda eng to‘g‘ri qadam qaysi?",
              ru: "Какой шаг самый правильный при проверке ответа с возможными ошибками?",
              en: "What is the best step when checking an answer that may contain errors?",
            },
            options: {
              uz: [
                "Shubhali faktlarni ajratib, ishonchli manbadan tekshirish",
                "Uni hech qanday tekshiruvsiz darhol tarqatish",
                "Savolni bir xil so‘z bilan 10 marta qayta yuborish",
              ],
              ru: [
                "Выделить сомнительные факты и проверить по надёжному источнику",
                "Сразу распространить без какой-либо проверки",
                "Отправить тот же вопрос 10 раз подряд",
              ],
              en: [
                "Isolate questionable claims and verify them via a reliable source",
                "Share it immediately without any verification",
                "Send the exact same prompt 10 times",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Aniq manbadan tekshirish — xatoni aniqlashning eng ishonchli yo‘li.",
              ru: "Верно! Проверка по надёжному источнику — лучший способ выявить неточность.",
              en: "Correct! Verifying against a reliable source is the surest way to catch errors.",
            },
          },
        ],
      },
      {
        stepNumber: 4,
        name: {
          uz: "O‘rganganini kundalik ishda qo‘llash",
          ru: "Применение изученного в повседневной работе",
          en: "Applying what you learned in daily work",
        },
        objective: {
          uz: "Dars oxirida o‘quvchi kundalik ish yoki o‘qishda qayta ishlata oladigan aniq so‘rov yoki oddiy ish tartibini yaratadi va yakuniy loyiha sifatida haftalik o‘quv rejasi yoki promptlar to‘plamini tayyorlaydi.",
          ru: "К концу урока ученик создаёт повторяемый запрос или простой рабочий порядок для ежедневной учёбы/работы и оформляет итоговый проект — недельный план обучения или набор промптов.",
          en: "By the end of the lesson, learners create a repeatable prompt or simple daily routine and produce a final mini-project: a weekly study plan or a prompt pack.",
        },
        lesson: {
          uz: "O‘rgangan usullaringizni (aniq so‘rov, rol/kontekst/cheklov/format, tekshiruv odati) bitta takrorlanuvchi tartibga birlashtiring. Yakuniy mini-loyiha sifatida o‘zingiz uchun **haftalik o‘quv rejasi** yoki **qayta ishlatiladigan promptlar to‘plami** tayyorlang va uni amalda sinab ko‘ring.",
          ru: "Объедините изученные приёмы (чёткий запрос, задача/контекст/ограничения/формат, проверка) в повторяемый порядок. В качестве мини-проекта подготовьте **недельный план обучения** или **набор промптов** и проверьте его на практике.",
          en: "Combine what you learned (clear prompts, task/context/constraints/format, verification) into a repeatable routine. As a mini-project, create a **weekly study plan** or a **prompt pack** and test it in practice.",
        },
        badVsGoodPrompt: {
          bad: {
            uz: "Yomon yondashuv: «Har safar yangi o‘ylayman, eski foydali promptlarimni saqlamayman.»",
            ru: "Слабый подход: «Каждый раз придумываю заново и не сохраняю удачные промпты.»",
            en: "Weak approach: «Inventing from scratch every time without saving reusable prompts.»",
          },
          good: {
            uz: "Yaxshilangan yondashuv: «Har hafta 1 marta tayyor promptlar to‘plamim yoki haftalik o‘quv rejam asosida 3 ta aniq vazifa bajaraman va natijani tekshiraman.»",
            ru: "Улучшенный подход: «Раз в неделю выполняю 3 конкретные задачи по своему набору промптов или недельному плану и проверяю результат.»",
            en: "Improved approach: «Once a week, run 3 concrete tasks from my prompt pack or weekly study plan and verify the output.»",
          },
        },
        example: {
          uz: "Siz 3 ta tayyor promptdan iborat to‘plam tuzasiz: 1) haftalik o‘quv rejasini yangilash, 2) matnni xulosalash, 3) vazifalarni tartiblash.",
          ru: "Вы собираете набор из 3 промптов: 1) обновление недельного плана, 2) резюме текста, 3) сортировка задач.",
          en: "You build a 3-prompt pack: 1) updating a weekly study plan, 2) summarizing text, 3) sorting tasks.",
        },
        practiceExercise: {
          uz: "O‘zingiz uchun **haftalik o‘quv rejasi** YOKI **3 ta tayyor promptdan iborat to‘plam** yarating va uni 1 ta real vazifa bilan sinab ko‘ring.",
          ru: "Создайте для себя **недельный план обучения** ИЛИ **набор из 3 готовых промптов** и проверьте на 1 реальной задаче.",
          en: "Create a **weekly study plan** OR a **3-prompt pack** for yourself and test it on 1 real task.",
        },
        task: {
          uz: "Yakuniy mini-loyiha sifatida haftalik o‘quv rejasi yoki promptlar to‘plamini yozing va uni qanday qo‘llashingizni 2 gapda ifodalang.",
          ru: "Оформите недельный план обучения или набор промптов как мини-проект и в 2 предложениях опишите, как будете его применять.",
          en: "Write a weekly study plan or prompt pack as a mini-project and describe in 2 sentences how you will use it.",
        },
        selfCheckCriteria: {
          uz: [
            "Haftalik o‘quv rejasi yoki promptlar to‘plami tayyorlandimi?",
            "Unda maqsad/vazifa va aniq natija ko‘rinishi bormi?",
            "Kelasi hafta ham qayta ishlata oladigan darajada tushunarlimi?",
          ],
          ru: [
            "Подготовлен ли недельный план обучения или набор промптов?",
            "Есть ли в нём цель/задача и понятный ожидаемый результат?",
            "Достаточно ли он понятен, чтобы использовать на следующей неделе?",
          ],
          en: [
            "Is a weekly study plan or prompt pack ready?",
            "Does it include a clear goal/task and expected output?",
            "Is it clear enough to reuse next week?",
          ],
        },
        exerciseTip: {
          uz: "Bir urinishda mukammal qilishga urinmang — tayyor shablonni yozing va haftalik ishingizda sinab, boyitib boring.",
          ru: "Не стремитесь к идеалу с первой попытки — запишите рабочий шаблон и улучшайте его на практике.",
          en: "Don’t aim for perfection on attempt one—write a working template and refine it through use.",
        },
        samplePrompt: {
          uz: "Men quyidagi 3 ta vazifani muntazam bajaraman: [1-vazifa], [2-vazifa], [3-vazifa]. Har biri uchun qayta ishlatiladigan qisqa prompt shabloni tuzib ber.",
          ru: "Я регулярно выполняю 3 задачи: [задача 1], [задача 2], [задача 3]. Составь для каждой короткий переиспользуемый шаблон промпта.",
          en: "I regularly do 3 tasks: [task 1], [task 2], [task 3]. Create a short, reusable prompt template for each.",
        },
        videoUrl: "",
        quizzes: [
          {
            question: {
              uz: "Yakuniy mini-loyiha sifatida qaysi ishlar mos keladi?",
              ru: "Какие работы подходят в качестве итогового мини-проекта?",
              en: "Which deliverables fit well as a capstone mini-project?",
            },
            options: {
              uz: [
                "Haftalik o‘quv rejasini tuzish yoki qayta ishlatiladigan promptlar to‘plamini tayyorlash",
                "Hech qanday reja va shablonsiz faqat tasodifiy savollar berish",
                "Kurs mavzusiga aloqasi bo‘lmagan boshqa ishlar",
              ],
              ru: [
                "Составление недельного плана обучения или подготовка набора переиспользуемых промптов",
                "Случайные вопросы без плана и шаблонов",
                "Задачи, не связанные с темой курса",
              ],
              en: [
                "Building a weekly study plan or preparing a reusable prompt pack",
                "Asking random questions with no plan or templates",
                "Tasks unrelated to the course topic",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Haftalik o‘quv rejasi yoki promptlar to‘plami o‘rganganlarni kundalik ishga bog‘laydi.",
              ru: "Верно! Недельный план или набор промптов связывает теорию с ежедневной практикой.",
              en: "Correct! A weekly study plan or prompt pack connects what you learned to everyday practice.",
            },
          },
          {
            question: {
              uz: "Nima uchun tayyor promptlar to‘plami yoki haftalik reja kundalik ishlarda foydali?",
              ru: "Чем полезен набор готовых промптов или недельный план в повседневной работе?",
              en: "Why are a prompt pack or weekly study plan helpful in daily work?",
            },
            options: {
              uz: [
                "Vaqtni tejaydi, tartib beradi va natijani muntazam takrorlashga yordam beradi",
                "Javoblarni avtomatik tekshirish zaruratini yo‘qotadi",
                "Faqat bir marta o‘qib qo‘yish uchun kerak",
              ],
              ru: [
                "Экономит время, даёт порядок и помогает стабильно повторять результат",
                "Отменяет необходимость проверять ответы",
                "Нужен только для однократного прочтения",
              ],
              en: [
                "Saves time, adds structure, and helps repeat good results consistently",
                "Eliminates the need to verify answers",
                "Only useful for reading once",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Tayyor shablon va reja ish jarayonini tezlashtiradi va tartibli qiladi.",
              ru: "Верно! Готовый шаблон и план ускоряют работу и делают её системной.",
              en: "Correct! A ready template and plan speed up work and keep it structured.",
            },
          },
          {
            question: {
              uz: "Mini-loyihani tuzgandan keyingi eng to‘g‘ri qadam qaysi?",
              ru: "Какой шаг самый правильный после создания мини-проекта?",
              en: "What is the best step after creating your mini-project?",
            },
            options: {
              uz: [
                "Uni amaliy vazifada sinab ko‘rish va qulayligiga qarab yaxshilab borish",
                "Uni hech qachon ishlatmasdan yopib qo‘yish",
                "Faqat bitta qismini o‘qib, qolganini tashlab ketish",
              ],
              ru: [
                "Проверить на практике и улучшать по мере использования",
                "Закрыть и никогда не применять",
                "Прочитать одну часть и бросить остальное",
              ],
              en: [
                "Test it on a real task and refine it based on how it works",
                "Close it and never use it",
                "Read one part and leave the rest",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Amalda sinash va bosqichma-bosqich yaxshilash eng yaxshi o‘quv odatidir.",
              ru: "Верно! Практическая проверка и постепенное улучшение — лучший подход.",
              en: "Correct! Testing in practice and iterating is the best learning habit.",
            },
          },
        ],
      },
    ],
  },
  "python-ai": {
    title: {
      uz: "Python + AI Ilovalar",
      ru: "Python + ИИ-приложения",
      en: "Python + AI Applications",
    },
    subtitle: {
      uz: "Python dasturlash asoslari va AI imkoniyatlarini birlashtirib foydali dasturlar qurish.",
      ru: "Сочетаем основы Python и возможности ИИ для создания полезных утилит.",
      en: "Combine Python fundamentals with AI capabilities to build useful tools.",
    },
    modules: [
      {
        stepNumber: 1,
        name: {
          uz: "Python asoslari va muhit",
          ru: "Основы Python и окружение",
          en: "Python basics & environment",
        },
        objective: {
          uz: "O‘zgaruvchi, shart va funksiyalar yordamida kichik, qayta ishlatiladigan Python mantiqini yozish.",
          ru: "Писать небольшую переиспользуемую логику на Python с переменными, условиями и функциями.",
          en: "Write small, reusable Python logic using variables, conditionals, and functions.",
        },
        lesson: {
          uz: "O‘zgaruvchilar, shartlar (`if/else`), ro‘yxatlar va funksiyalar (`def`) har qanday Python dasturining asosidir. Kichik funksiyani alohida yozib tekshirib olish keyinchalik kattaroq ilovadagi xatolarni tez topishga yordam beradi.",
          ru: "Переменные, условия (`if/else`), списки и функции (`def`) — основа программ на Python. Небольшие функции проще проверять и отлаживать.",
          en: "Variables, conditionals (`if/else`), lists, and functions (`def`) form the core of Python programs. Small functions are easier to test and debug.",
        },
        badVsGoodPrompt: {
          bad: {
            uz: "Yomon so‘rov: «Menga Python’da katta loyiha yozib ber.»",
            ru: "Слабый запрос: «Напиши большой проект на Python.»",
            en: "Weak prompt: «Write a big Python project for me.»",
          },
          good: {
            uz: "Yaxshilangan so‘rov: «Python’da ism va darajani qabul qilib, mos salomlashuv qaytaradigan `greet_learner(name, level)` funksiyasini yoz va 3 ta test chaqiruvi ko‘rsat.»",
            ru: "Улучшенный запрос: «Напиши функцию `greet_learner(name, level)` на Python, возвращающую приветствие под уровень, и покажи 3 тестовых вызова.»",
            en: "Improved prompt: «Write `greet_learner(name, level)` in Python returning a level-matched greeting and show 3 test calls.»",
          },
        },
        example: {
          uz: "`greet_learner(\"Ali\", \"beginner\")` funksiyasini chaqirganda «Salom, Ali! Noldan boshlash bosqichidasiz» kabi aniq matn qaytadi.",
          ru: "Вызов `greet_learner(\"Ali\", \"beginner\")` возвращает понятное приветствие под выбранный уровень.",
          en: "Calling `greet_learner(\"Ali\", \"beginner\")` returns a clear greeting tailored to that level.",
        },
        practiceExercise: {
          uz: "Ism va darajani qabul qilib, mos matn qaytaradigan `greet_learner(name, level)` funksiyasini yozing va uni 3 xil qiymat (`beginner`, `basics`, `builder`) bilan sinab ko‘ring.",
          ru: "Напишите функцию `greet_learner(name, level)` и проверьте её с 3 значениями (`beginner`, `basics`, `builder`).",
          en: "Write `greet_learner(name, level)` and test it with 3 inputs (`beginner`, `basics`, `builder`).",
        },
        task: {
          uz: "Ism va daraja asosida salomlashuv qaytaradigan funksiya yozing va 3 xil qiymat bilan tekshiring.",
          ru: "Напишите функцию приветствия по имени и уровню и проверьте на 3 значениях.",
          en: "Write a greeting function taking name and level and test it with 3 values.",
        },
        selfCheckCriteria: {
          uz: [
            "Funksiya ism va darajani to‘g‘ri qabul qilyaptimi?",
            "3 xil qiymat bilan tekshirilganda kutilgan natija chiqyaptimi?",
          ],
          ru: [
            "Принимает ли функция имя и уровень?",
            "Возвращает ли ожидаемый результат на 3 значениях?",
          ],
          en: [
            "Does the function accept name and level?",
            "Does it return expected output for 3 inputs?",
          ],
        },
        exerciseTip: {
          uz: "Avval kichik funksiyalar yozib, ularni alohida sinab ko‘ring — keyin ularni bitta dasturga birlashtiring.",
          ru: "Сначала напишите и проверьте небольшие функции по отдельности, затем объедините их.",
          en: "Write and test small functions independently first, then combine them.",
        },
        samplePrompt: {
          uz: "Menga Python’da foydalanuvchi ismini va darajasini qabul qilib, unga mos salomlashuv qaytaradigan sodda funksiya yozib ber va har bir qatorini izohla.",
          ru: "Напиши простую функцию на Python, которая принимает имя и уровень пользователя и возвращает приветствие, с пояснением каждой строки.",
          en: "Write a simple Python function taking a user's name and level and returning a tailored greeting, explaining each line.",
        },
        videoUrl: "",
        quizzes: [
          {
            question: {
              uz: "Nima uchun dasturni kichik funksiyalarga bo‘lib yozish foydali?",
              ru: "Почему полезно разбивать код на небольшие функции?",
              en: "Why is splitting code into small functions helpful?",
            },
            options: {
              uz: [
                "Har bir qismni alohida tekshirish va xatoni tez topish oson bo‘ladi",
                "Kod o‘qishga qiyinroq bo‘lishi uchun",
                "Funksiya yozmasdan yozish mumkin bo‘lmagani uchun",
              ],
              ru: [
                "Проще проверять каждую часть отдельно и быстрее находить ошибки",
                "Чтобы усложнить чтение кода",
                "Потому что иначе код не запускается",
              ],
              en: [
                "It is easier to test each part separately and locate bugs faster",
                "To make code harder to read",
                "Because Python cannot run without functions",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Kichik funksiyalar kodni tartibli va tekshirishga qulay qiladi.",
              ru: "Верно! Небольшие функции делают код понятнее и проще для тестирования.",
              en: "Correct! Small functions keep code organized and easier to test.",
            },
          },
        ],
      },
    ],
  },
  automation: {
    title: {
      uz: "AI Avtomatlashtirish va Agentlar",
      ru: "ИИ-автоматизация и агенты",
      en: "AI Automation & Agents",
    },
    subtitle: {
      uz: "Takrorlanuvchi jarayonlarni avtomatlashtirish, ma’lumot oqimlarini boshqarish va foydali ssenariylar yaratish.",
      ru: "Автоматизация повторяющихся процессов, управление потоками данных и создание сценариев.",
      en: "Automate repetitive workflows, manage data flows, and build practical scenarios.",
    },
    modules: [
      {
        stepNumber: 1,
        name: {
          uz: "Avtomatlashtirish mantiqi va triggerlar",
          ru: "Логика автоматизации и триггеры",
          en: "Automation logic & triggers",
        },
        objective: {
          uz: "Jarayonni boshlaydigan hodisa (trigger), kiruvchi ma’lumot, AI ishlovi va yakuniy natijani ketma-ket sxemada ifodalash.",
          ru: "Описывать цепочку из события-триггера, входных данных, обработки ИИ и результата.",
          en: "Map a flow of trigger event, input data, AI step, and final output.",
        },
        lesson: {
          uz: "Har qanday avtomatlashtirish jarayoni 4 asosiy bo‘g‘indan iborat: hodisa (trigger — nima jarayonni boshlaydi), kiruvchi ma’lumot (input), AI bosqichi (tahlil/tasnif/xulosa) va natija (output).",
          ru: "Любой сценарий автоматизации состоит из 4 звеньев: триггер, входные данные, шаг обработки ИИ и результат.",
          en: "Every automation flow has 4 core links: trigger, input data, AI processing step, and output.",
        },
        badVsGoodPrompt: {
          bad: {
            uz: "Yomon so‘rov: «Menga hamma ishni o‘zi qiladigan agent yasab ber.»",
            ru: "Слабый запрос: «Сделай агента, который сам делает всю работу.»",
            en: "Weak prompt: «Build an agent that does everything automatically.»",
          },
          good: {
            uz: "Yaxshilangan so‘rov: «Yangi xabar kelganda uni qabul qilib, Savol / Muammo / Taklifga ajratadigan 4 qadamli (Trigger -> Kirish -> AI -> Natija) oddiy sxema yoz.»",
            ru: "Улучшенный запрос: «Опиши простой 4-шаговый сценарий (Триггер -> Вход -> ИИ -> Результат), который классифицирует новое сообщение на Вопрос / Проблему / Предложение.»",
            en: "Improved prompt: «Write a simple 4-step flow (Trigger -> Input -> AI -> Output) that classifies a new message into Question / Issue / Idea.»",
          },
        },
        example: {
          uz: "Yangi murojaat keladi (trigger) -> matn olinadi (kirish) -> toifaga ajratiladi (AI) -> qisqa javob qoralamasi tayyorlanadi (natija).",
          ru: "Поступает новое обращение (триггер) -> берётся текст (вход) -> определяется категория (ИИ) -> готовится черновик ответа (результат).",
          en: "A new message arrives (trigger) -> text is read (input) -> sorted into a category (AI) -> draft reply is prepared (output).",
        },
        practiceExercise: {
          uz: "Kundalik 1 ta jarayon uchun Trigger -> Kirish -> AI -> Natija ketma-ketligini yozing va har bir qadam nima qilishini 1 gapdan izohlang.",
          ru: "Опишите цепочку Триггер -> Вход -> ИИ -> Результат для 1 процесса и поясните каждый шаг в одном предложении.",
          en: "Write Trigger -> Input -> AI -> Output for 1 process and explain each step in one sentence.",
        },
        task: {
          uz: "1 ta jarayon uchun Trigger -> Kirish -> AI -> Natija sxemasini tuzing.",
          ru: "Составьте схему Триггер -> Вход -> ИИ -> Результат для 1 процесса.",
          en: "Create a Trigger -> Input -> AI -> Output flow for 1 process.",
        },
        selfCheckCriteria: {
          uz: [
            "Trigger va natija aniq ajratilganmi?",
            "Jarayon ortiqcha murakkablashtirilmasdan sodda tuzilganmi?",
          ],
          ru: [
            "Чётко ли выделены триггер и результат?",
            "Проста ли схема без лишней сложности?",
          ],
          en: [
            "Are the trigger and output clearly separated?",
            "Is the flow simple without unnecessary complexity?",
          ],
        },
        exerciseTip: {
          uz: "Avval kichik va aniq ssenariydan boshlang — keyin unga qo‘shimcha shartlar qo‘shasiz.",
          ru: "Начинайте с небольшого понятного сценария и добавляйте условия постепенно.",
          en: "Start with a small, clear scenario and add conditions step by step.",
        },
        samplePrompt: {
          uz: "Yangi murojaat kelganda uni qisqa tahlil qilib, toifaga ajratadigan Trigger -> Kirish -> AI -> Natija sxemasini tuzib ber.",
          ru: "Составь схему Триггер -> Вход -> ИИ -> Результат для анализа и классификации нового обращения.",
          en: "Create a Trigger -> Input -> AI -> Output flow to analyze and classify a new inquiry.",
        },
        videoUrl: "",
        quizzes: [
          {
            question: {
              uz: "Avtomatlashtirishda «trigger» nimani bildiradi?",
              ru: "Что означает «триггер» в автоматизации?",
              en: "What does a «trigger» mean in automation?",
            },
            options: {
              uz: [
                "Jarayonni ishga tushiradigan boshlang‘ich hodisa",
                "Faqat yakuniy hisobot fayli",
                "Ma’lumotlarni o‘chirib tashlash tugmasi",
              ],
              ru: [
                "Стартовое событие, которое запускает процесс",
                "Только итоговый файл отчёта",
                "Кнопка удаления данных",
              ],
              en: [
                "The starting event that kicks off the workflow",
                "Only the final report file",
                "A button that deletes data",
              ],
            },
            correctIndex: 0,
            explanation: {
              uz: "To‘g‘ri! Trigger — jarayonni boshlaydigan hodisa (masalan, yangi xabar kelishi).",
              ru: "Верно! Триггер — это событие, запускающее сценарий (например, новое сообщение).",
              en: "Correct! A trigger is the event that starts the workflow (such as a new message).",
            },
          },
        ],
      },
    ],
  },
};