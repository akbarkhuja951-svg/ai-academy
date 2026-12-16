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
  example: LocalizedText;
  practiceExercise: LocalizedText;
  task: LocalizedText;
  exerciseTip: LocalizedText;
  samplePrompt: LocalizedText;
  quiz: QuizItem;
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
      uz: "1-kun (Dushanba): AI kuchli tomonlari va cheklovlarini 3 ta misolda tekshirish.\n2-kun (Chorshanba): Kundalik vazifalar uchun rol + kontekst + format asosida 3 ta prompt yozish.\n3-kun (Juma): Katta matnni 5 ta asosiy fikrga ajratib, 3 qadamli reja tuzish.\n4-kun (Yakshanba): Haftalik rejalashtirish shablonini real vazifalarda sinash.",
      ru: "День 1 (Понедельник): Проверить сильные стороны и ограничения ИИ на 3 примерах.\nДень 2 (Среда): Написать 3 промпта по формуле роль + контекст + формат для ежедневных задач.\nДень 3 (Пятница): Разбить большой текст на 5 главных мыслей и составить план из 3 шагов.\nДень 4 (Воскресенье): Протестировать шаблон недельного планирования на реальных задачах.",
      en: "Day 1 (Monday): Test AI strengths and limitations across 3 examples.\nDay 2 (Wednesday): Write 3 prompts using role + context + format for daily tasks.\nDay 3 (Friday): Distill a long text into 5 key points and a 3-step action plan.\nDay 4 (Sunday): Test your weekly planning template on real tasks.",
    },
    "prompt-pack": {
      uz: "1. Reja tuzuvchi prompt: «Sen o‘quv metodistisan. Menga 7 kunlik, kuniga 45 daqiqalik o‘quv jadvalini jadval ko‘rinishida tuzib ber.»\n2. Matn xulosalovchi prompt: «Quyidagi matndan 5 ta eng muhim fikrni ajrat va bugun bajariladigan 3 ta aniq qadam yoz.»\n3. Vazifa tartiblovchi prompt: «Quyidagi vazifalarimni Muhim / O‘rtacha / Keyinroq guruhlariga ajratib, 1-navbatdagi ishni ko‘rsat.»",
      ru: "1. Промпт для плана: «Ты методист обучения. Составь мне учебный план на 7 дней по 45 минут в день в виде таблицы.»\n2. Промпт для резюме: «Выдели 5 главных мыслей из текста ниже и напиши 3 конкретных шага на сегодня.»\n3. Промпт для приоритетов: «Раздели мои задачи на Важно / Средне / Позже и покажи задачу №1 на сегодня.»",
      en: "1. Planning prompt: «Act as a learning designer. Create a 7-day study schedule at 45 minutes/day in table format.»\n2. Summarizing prompt: «Extract 5 key ideas from the text below and write 3 concrete actions for today.»\n3. Prioritizing prompt: «Sort my tasks into High / Medium / Later and highlight the #1 task to start with.»",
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
      uz: "Kundalik vazifalar, matn, tahlil va rejalashtirishda AI vositalaridan samarali foydalanish.",
      ru: "Эффективное использование ИИ для повседневных задач, текстов, анализа и планирования.",
      en: "Using AI effectively for daily tasks, writing, analysis, and planning.",
    },
    modules: [
      {
        stepNumber: 1,
        name: {
          uz: "AI qanday ishlaydi va asosiy tushunchalar",
          ru: "Как работает ИИ и базовые понятия",
          en: "How AI works & core concepts",
        },
        objective: {
          uz: "AI modelining kuchli tomonlari va cheklovlarini farqlash hamda javoblarni xavfsiz tekshirish odatini shakllantirish.",
          ru: "Различать сильные стороны и ограничения моделей ИИ и выработать привычку проверять ответы.",
          en: "Distinguish AI strengths and limits and build a habit of verifying outputs.",
        },
        lesson: {
          uz: "Til modellari matndagi naqsh va ehtimolliklarga tayanib javob tuzadi. Ular g‘oya berish, qoralama yozish va matnni qayta ishlashda juda tez ishlaydi, lekin fakt, sana, raqam yoki huquqiy/tibbiy jihatlarni tekshirish har doim sizning vazifangizdir.",
          ru: "Языковые модели строят ответы на основе закономерностей и вероятностей. Они быстро помогают с идеями, черновиками и обработкой текста, но проверка фактов, дат, цифр и важных деталей всегда остаётся за вами.",
          en: "Language models generate responses based on patterns and probabilities. They are fast for brainstorming, drafting, and text processing, but verifying facts, dates, numbers, and high-stakes details is always your job.",
        },
        example: {
          uz: "AI sizga 5 kunlik o‘qish jadvalini 10 soniyada tuzib beradi, lekin undagi imtihon sanasi yoki manba havolasini asl manbadan o‘zingiz tekshirib tasdiqlaysiz.",
          ru: "ИИ за 10 секунд составит 5-дневный план учёбы, но дату экзамена или ссылку на источник нужно сверить по первоисточнику.",
          en: "AI can draft a 5-day study plan in 10 seconds, while you verify exam dates or source links against the original source.",
        },
        practiceExercise: {
          uz: "Bitta kundalik mavzuda (masalan, o‘qish yoki sayohat rejasini tuzish) AI’dan javob oling, keyin undagi 2 ta da’voning qaysi qismi umumiy maslahat-u, qaysi qismi tekshirishni talab qilishini yozing.",
          ru: "Получите ответ ИИ на бытовую тему (например, план поездки или учёбы) и отметьте 2 утверждения: где общий совет, а что требует проверки.",
          en: "Get an AI response on an everyday topic (like a study or trip plan), then note 2 claims: what is general advice vs. what needs verification.",
        },
        task: {
          uz: "AI’dan 1 ta mavzu bo‘yicha javob oling va uning 2 ta jihatini (foydali qoralama vs. tekshirilishi kerak bo‘lgan fakt) ajratib yozing.",
          ru: "Возьмите 1 тему у ИИ и выпишите 2 момента: полезный черновик и факт, который нужно проверить.",
          en: "Pick 1 topic with AI and note 2 points: a helpful draft vs. a factual detail to verify.",
        },
        exerciseTip: {
          uz: "AI javobini tayyor haqiqat emas, balki tez tayyorlanadigan qoralama deb ko‘ring va muhim faktlarni albatta tekshiring.",
          ru: "Смотрите на ответ ИИ как на быстрый черновик, а не на истину в последней инстанции, и проверяйте ключевые факты.",
          en: "Treat AI output as a fast first draft rather than final truth, and verify important facts.",
        },
        samplePrompt: {
          uz: "Menga sun'iy intellektning 3 ta kuchli tomoni va 3 ta cheklovini oddiy kundalik misollar bilan tushuntirib ber. Har birini 2 gapdan oshirma.",
          ru: "Объясни 3 сильные стороны и 3 ограничения искусственного интеллекта на простых жизненных примерах. Не более 2 предложений на каждый пункт.",
          en: "Explain 3 strengths and 3 limitations of AI using simple everyday examples. Keep each item to at most 2 sentences.",
        },
        quiz: {
          question: {
            uz: "AI bergan muhim fakt yoki sanani ishlatishdan oldin nima qilish eng to‘g‘ri?",
            ru: "Что правильнее всего сделать перед использованием важного факта или даты от ИИ?",
            en: "What is the best practice before relying on an important fact or date from AI?",
          },
          options: {
            uz: [
              "Darhol ishonchli manba sifatida to‘g‘ridan-to‘g‘ri ishlatish",
              "Asl manba yoki ishonchli ma’lumot bilan tekshirib ko‘rish",
              "Savolni faqat boshqa rangda qayta yozish",
            ],
            ru: [
              "Сразу использовать как надёжный источник",
              "Проверить по первоисточнику или надёжным данным",
              "Просто переформулировать вопрос иначе",
            ],
            en: [
              "Use it directly as an authoritative source",
              "Verify it against a primary or reliable source",
              "Rephrase the question without checking",
            ],
          },
          correctIndex: 1,
          explanation: {
            uz: "To‘g‘ri! Modellarda xato yoki taxmin ehtimoli bo‘lishi mumkin, shuning uchun muhim ma’lumotlarni tekshirish muhim.",
            ru: "Верно! Модели могут ошибаться или додумывать, поэтому важно проверять ключевые данные.",
            en: "Correct! Models can make errors or guess, so verifying key details is essential.",
          },
        },
      },
      {
        stepNumber: 2,
        name: {
          uz: "Aniq va natijador prompt yozish",
          ru: "Написание чётких и результативных промптов",
          en: "Writing clear, high-signal prompts",
        },
        objective: {
          uz: "Promptga rol, vaziyat/chegara va kerakli format berib, birinchi urinishdayoq aniq va tartibli natija olish.",
          ru: "Задавать роль, контекст/ограничения и формат ответа, чтобы получать точный результат с первой попытки.",
          en: "Provide role, context/constraints, and output format to get structured results right away.",
        },
        lesson: {
          uz: "Samarali promptda uchta tayanch bo‘ladi: kim bo‘lib javob berish (rol), vaziyat va maqsad (kontekst) hamda javob ko‘rinishi (jadval, ro‘yxat, qisqa xulosa). Savol qanchalik aniq bo‘lsa, qayta so‘rashga shuncha kam vaqt ketadi.",
          ru: "Сильный промпт опирается на три опоры: роль, контекст и задачу, а также формат ответа (таблица, список, краткая сводка). Чем точнее запрос, тем меньше правок потребуется.",
          en: "Strong prompts rest on three pillars: role, context and goal, and output format (table, list, short summary). Clearer instructions mean fewer follow-up rounds.",
        },
        example: {
          uz: "«Reja tuzib ber» o‘rniga: «Sen o‘quv metodistisan; 7 kunlik o‘qish rejasini har kuni 45 daqiqaga mo‘ljallab jadval ko‘rinishida yoz».",
          ru: "Вместо «Составь план»: «Ты методист обучения; напиши план занятий на 7 дней по 45 минут в день в виде таблицы».",
          en: "Instead of «Make a plan»: «Act as a learning designer; write a 7-day study plan at 45 minutes/day in table format».",
        },
        practiceExercise: {
          uz: "Avval oddiy qisqa so‘rov yuboring, keyin unga rol, muddat va format qo‘shib ikkinchi prompt yozing va ikki javobning farqini solishtiring.",
          ru: "Сначала отправьте короткий запрос, затем напишите второй — с ролью, сроком и форматом — и сравните результаты.",
          en: "Send a short request first, then write a second one adding role, timeframe, and format, and compare the outputs.",
        },
        task: {
          uz: "1 ta vazifa uchun oddiy prompt va aniq (rol + kontekst + format) prompt yozib, natijalarini solishtiring.",
          ru: "Составьте для одной задачи простой промпт и структурированный (роль + контекст + формат) и сравните ответы.",
          en: "Write a simple prompt and a structured (role + context + format) prompt for 1 task and compare results.",
        },
        exerciseTip: {
          uz: "Promptda rol, vaziyat va javob formatini (jadval, ro‘yxat, qisqa matn) aniq ayting.",
          ru: "Явно указывайте роль, контекст и формат ответа (таблица, список, краткий текст).",
          en: "State the role, context, and desired format (table, list, brief text) explicitly.",
        },
        samplePrompt: {
          uz: "Sen o‘quv metodisti bo‘lib ishlagin. Men o‘rganish jadvali tuzmoqchiman. 1 haftalik sodda o‘quv rejasini jadval ko‘rinishida yozib ber.",
          ru: "Выступи в роли методиста обучения. Мне нужно составить расписание занятий. Напиши простой недельный план обучения в виде таблицы.",
          en: "Act as a learning designer. I want to build a study schedule. Write a simple 1-week learning plan in table format.",
        },
        quiz: {
          question: {
            uz: "Qaysi prompt natijani aniq va foydaliroq qiladi?",
            ru: "Какой промпт даст более точный и полезный результат?",
            en: "Which prompt produces a clearer and more useful result?",
          },
          options: {
            uz: [
              "«Menga yordam ber»",
              "«Sen o‘quv metodistisan; 1 haftalik o‘qish rejasini jadval ko‘rinishida, har kuni 45 daqiqaga mo‘ljallab yoz»",
              "«Batafsilroq qilib hammasini ayt»",
            ],
            ru: [
              "«Помоги мне»",
              "«Ты методист обучения; напиши план на 7 дней в виде таблицы по 45 минут в день»",
              "«Расскажи всё поподробнее»",
            ],
            en: [
              "«Help me»",
              "«Act as a learning designer; write a 7-day plan in table format at 45 minutes/day»",
              "«Tell me everything in more detail»",
            ],
          },
          correctIndex: 1,
          explanation: {
            uz: "To‘g‘ri! Rol, vaqt chegarasi va javob formati aniq ko‘rsatilganda natija ancha aniq chiqadi.",
            ru: "Верно! Когда заданы роль, рамки по времени и формат, результат получается гораздо точнее.",
            en: "Correct! Specifying role, time scope, and format makes outputs much more reliable.",
          },
        },
      },
      {
        stepNumber: 3,
        name: {
          uz: "Tahlil, xulosa va ish oqimlari",
          ru: "Анализ, резюме и рабочие цепочки",
          en: "Analysis, summaries & workflows",
        },
        objective: {
          uz: "Katta matn yoki ma’lumotni ikki bosqichda (asosiy fikrlar -> harakat rejasiga) tartiblab ishlashni o‘rganish.",
          ru: "Научиться обрабатывать большой текст в два шага: выделить главные мысли и превратить их в план действий.",
          en: "Break long text into two steps: extract core ideas first, then turn them into action steps.",
        },
        lesson: {
          uz: "Uzun maqola, hisobot yoki eslatmalarni biryo‘la barcha savollarga javob berishga majburlash o‘rniga jarayonni ikki bosqichga bo‘ling: 1) asosiy fikrlarni ajratib olish, 2) ulardan aniq harakat rejasini tuzish.",
          ru: "Вместо одного перегруженного запроса на длинный текст разделите работу на два шага: 1) выделить ключевые тезисы, 2) составить конкретный план действий на их основе.",
          en: "Instead of asking one overloaded prompt to do everything at once on a long text, split it into two steps: 1) extract core points, 2) build concrete next steps from them.",
        },
        example: {
          uz: "20 qatorlik dars konspektidan avval 5 ta tayanch fikrni chiqarasiz, keyin faqat shu fikrlarga tayangan 3 ta bugungi mashqni belgilaysiz.",
          ru: "Из конспекта на 20 строк сначала выделяете 5 опорных мыслей, а затем на их основе — 3 шага на сегодня.",
          en: "From 20 lines of notes, first extract 5 key takeaways, then list 3 concrete actions for today.",
        },
        practiceExercise: {
          uz: "Taxminan 15–20 qatorlik matn yoki eslatmani oling; avval 5 ta asosiy fikrni chiqartiring, keyin faqat shu fikrlarga tayangan 3 ta amaliy qadam yozdiring.",
          ru: "Возьмите текст или заметку на 15–20 строк: сначала выделите 5 главных мыслей, затем на их основе сформулируйте 3 практических шага.",
          en: "Take a 15–20 line text or note: first extract 5 core points, then generate 3 practical steps grounded in them.",
        },
        task: {
          uz: "1 ta matn yoki konspekt asosida avval 5 ta asosiy fikr, keyin 3 ta harakat qadamini hosil qiling.",
          ru: "По одному тексту или конспекту получите сначала 5 главных мыслей, затем 3 шага действий.",
          en: "From 1 text or set of notes, produce 5 key takeaways followed by 3 action steps.",
        },
        exerciseTip: {
          uz: "Katta ma’lumotni biryo‘la tashlash o‘rniga avval asosiy g‘oyalarni ajratib oling, keyin harakat rejasiga aylantiring.",
          ru: "Сначала выделите ключевые идеи, а уже затем переводите их в план действий.",
          en: "Extract key ideas first, then convert them into an action plan.",
        },
        samplePrompt: {
          uz: "Quyidagi matndan 5 ta eng muhim fikrni ajratib ol va ularga asoslanib bugun bajarish mumkin bo‘lgan 3 ta aniq qadam yoz: [matnni shu yerga qo‘ying]",
          ru: "Выдели 5 самых важных мыслей из текста ниже и на их основе напиши 3 конкретных шага, которые можно сделать сегодня: [вставьте текст сюда]",
          en: "Extract 5 key points from the text below and write 3 concrete steps I can take today based on them: [paste text here]",
        },
        quiz: {
          question: {
            uz: "Katta matn bilan ishlashda qanday ketma-ketlik samaraliroq?",
            ru: "Какой порядок работы с большим текстом эффективнее?",
            en: "Which sequence works better when handling a long text?",
          },
          options: {
            uz: [
              "Avval asosiy g‘oyalarni ajratish, keyin ulardan amaliy reja tuzish",
              "Matnni umuman o‘qimasdan faqat tasodifiy jumlani olish",
              "Barcha gaplarni bir xil uzunlikda qayta yozishni so‘rash",
            ],
            ru: [
              "Сначала выделить главные идеи, затем составить план действий",
              "Взять случайное предложение без чтения текста",
              "Попросить переписать все предложения одинаковой длины",
            ],
            en: [
              "Extract key ideas first, then build an action plan",
              "Pick a random sentence without reading",
              "Ask to rewrite every sentence to the same length",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Bosqichma-bosqich tahlil va xulosa olish muhim fikrlarning yo‘qolmasligini ta’minlaydi.",
            ru: "Верно! Пошаговый разбор помогает не упустить главное и перейти к действиям.",
            en: "Correct! Step-by-step extraction keeps key points intact before planning actions.",
          },
        },
      },
      {
        stepNumber: 4,
        name: {
          uz: "Yakuniy amaliy mini-loyiha",
          ru: "Итоговый практический мини-проект",
          en: "Capstone practical mini-project",
        },
        objective: {
          uz: "Haftalik vazifalar yoki o‘qish rejasini tartiblash uchun qayta ishlatish mumkin bo‘lgan tayyor shablon yaratish.",
          ru: "Создать готовый переиспользуемый шаблон для упорядочивания недельных задач или учебного плана.",
          en: "Build a reusable template for organizing weekly tasks or a study schedule.",
        },
        lesson: {
          uz: "Haqiqiy ko‘nikma bir martalik yaxshi javobda emas, balki har hafta takror ishlatish mumkin bo‘lgan tayyor ish oqimida (shablonda) ko‘rinadi. Qoidani bir marta aniqlang va kamida ikki xil vazifalar ro‘yxati bilan sinab ko‘ring.",
          ru: "Настоящий навык проявляется не в одном удачном ответе, а в повторяемом шаблоне. Определите правило один раз и проверьте минимум на двух разных списках задач.",
          en: "Real skill shows up in a repeatable workflow rather than a one-off answer. Define the rule once and test it on at least two different task lists.",
        },
        example: {
          uz: "Har dushanba 8 ta vazifani tashlaysiz, prompt shabloni esa ularni «Bugun», «Shu hafta» va «Keyinroq» guruhlariga bo‘lib, 1-navbatdagi ishni ko‘rsatadi.",
          ru: "Каждый понедельник вы вставляете 8 задач, а шаблон делит их на «Сегодня», «На этой неделе» и «Позже» и выделяет задачу №1.",
          en: "Every Monday you paste 8 tasks, and your template sorts them into Today, This Week, and Later while highlighting task #1.",
        },
        practiceExercise: {
          uz: "Haftalik vazifalaringizni tartiblash uchun tayyor prompt shablonini saqlab qo‘ying va uni kamida 2 marta turli vazifalar ro‘yxati bilan ishlatib ko‘ring.",
          ru: "Сохраните готовый шаблон промпта для разбора задач и проверьте его минимум на 2 разных списках.",
          en: "Save a reusable task-sorting prompt template and run it on at least 2 different task lists.",
        },
        task: {
          uz: "Haftalik vazifalarni tartiblaydigan shablon prompt tuzing va uni 2 xil ro‘yxat bilan tekshiring.",
          ru: "Составьте шаблон промпта для задач недели и проверьте на 2 разных списках.",
          en: "Create a weekly task-sorting prompt template and test it on 2 lists.",
        },
        exerciseTip: {
          uz: "Bir marta ishlaydigan prompt emas, balki har hafta qayta ishlata oladigan tayyor shablon yarating.",
          ru: "Делайте не разовый запрос, а шаблон, который удобно применять каждую неделю.",
          en: "Build a template you can reuse weekly rather than a one-time prompt.",
        },
        samplePrompt: {
          uz: "Mening haftalik vazifalarimni tartiblash uchun yordamchi bo‘l. Men senga vazifalar ro‘yxatini yuboraman, sen ularni muhimlik bo‘yicha 3 guruhga bo‘lib, bugungi 1-navbatdagi ishni ko‘rsat.",
          ru: "Будь моим помощником для разбора задач на неделю. Я отправлю список задач, а ты раздели его на 3 группы по приоритету и покажи задачу №1 на сегодня.",
          en: "Act as my weekly task organizer. I will send a task list; sort it into 3 priority groups and highlight the #1 task for today.",
        },
        quiz: {
          question: {
            uz: "Mini-loyihani yakunlashning eng yaxshi mezoni nima?",
            ru: "Какой лучший критерий завершения мини-проекта?",
            en: "What is the best sign that your mini-project is ready?",
          },
          options: {
            uz: [
              "Faqat bir marta sinab, keyin unutish",
              "O‘zingizning real vazifangizda ishlaydigan va qayta qo‘llash mumkin bo‘lgan shablon hosil qilish",
              "Imkon qadar uzun matn yozish",
            ],
            ru: [
              "Проверить один раз и забыть",
              "Получить работающий на реальных задачах и переиспользуемый шаблон",
              "Написать максимально длинный текст",
            ],
            en: [
              "Test once and forget about it",
              "Have a working, reusable template tested on real tasks",
              "Write as much text as possible",
            ],
          },
          correctIndex: 1,
          explanation: {
            uz: "To‘g‘ri! Real vazifada sinab ko‘rilgan va qayta ishlatish mumkin bo‘lgan shablon amaliy qiymat beradi.",
            ru: "Верно! Практическую ценность даёт шаблон, проверенный на деле и пригодный для повторного использования.",
            en: "Correct! Practical value comes from a template tested on real work that you can reuse.",
          },
        },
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
        quiz: {
          question: {
            uz: "Nima uchun dasturni kichik funksiyalarga bo‘lib yozish foydali?",
            ru: "Зачем разбивать программу на небольшие функции?",
            en: "Why is breaking code into small functions helpful?",
          },
          options: {
            uz: [
              "Har bir bo‘lakni alohida sinash va xatoni topish oson bo‘ladi",
              "Kod faqat uzunroq ko‘rinishi uchun",
              "Funksiyalar dasturni avtomatik tarjima qiladi",
            ],
            ru: [
              "Проще тестировать каждую часть отдельно и находить ошибки",
              "Только чтобы код выглядел длиннее",
              "Функции автоматически переводят код",
            ],
            en: [
              "Easier to test each part separately and locate bugs",
              "Only to make the code longer",
              "Functions automatically translate code",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Kichik funksiyalar kodni o‘qish, tekshirish va qayta ishlatishni ancha osonlashtiradi.",
            ru: "Верно! Небольшие функции упрощают чтение, проверку и повторное использование кода.",
            en: "Correct! Small functions make code easier to read, test, and reuse.",
          },
        },
      },
      {
        stepNumber: 2,
        name: {
          uz: "Ma’lumotlar va fayllar bilan ishlash",
          ru: "Работа с данными и файлами",
          en: "Working with data & files",
        },
        objective: {
          uz: "UTF-8 kodlashda JSON yoki matnli fayllardagi ma’lumotlarni o‘qish, yangilash va xavfsiz saqlash.",
          ru: "Читать, обновлять и сохранять данные в JSON или текстовых файлах в кодировке UTF-8.",
          en: "Read, update, and save JSON or text files safely using UTF-8 encoding.",
        },
        lesson: {
          uz: "Amaliy skriptlar ko‘pincha `.txt` yoki `.json` fayllardagi ma’lumotlarni o‘qiydi, o‘zgartiradi va qayta saqlaydi. Fayl strukturasini tartibli tutish va UTF-8 kodlashni ishlatish matn buzilmasligini ta’minlaydi.",
          ru: "Скрипты часто читают, изменяют и сохраняют данные в `.txt` или `.json`. Аккуратная структура и кодировка UTF-8 сохраняют текст без искажений.",
          en: "Practical scripts often read, update, and save `.txt` or `.json` files. Clean structure and UTF-8 encoding keep text intact.",
        },
        example: {
          uz: "`tasks.json` faylidagi vazifalar ro‘yxatini o‘qib, yangi vazifa qo‘shasiz va o‘zbekcha harflar buzilmasdan `encoding=\"utf-8\"` bilan qayta saqlaysiz.",
          ru: "Читаете список задач из `tasks.json`, добавляете задачу и сохраняете с `encoding=\"utf-8\"`.",
          en: "Read a task list from `tasks.json`, add a task, and save with `encoding=\"utf-8\"`.",
        },
        practiceExercise: {
          uz: "3 ta qisqa eslatma yoki vazifadan iborat `tasks.json` fayl yarating, uni Python orqali o‘qing, yangi vazifa qo‘shing va faylga qayta yozib qo‘ying.",
          ru: "Создайте `tasks.json` с 3 задачами, прочитайте его в Python, добавьте новую задачу и сохраните.",
          en: "Create `tasks.json` with 3 items, read it in Python, append a new item, and write it back.",
        },
        task: {
          uz: "JSON faylni o‘qiydigan, yangi element qo‘shadigan va UTF-8 formatda saqlaydigan skript tayyorlang.",
          ru: "Подготовьте скрипт, который читает JSON, добавляет элемент и сохраняет в UTF-8.",
          en: "Write a script that reads a JSON file, appends an item, and saves in UTF-8.",
        },
        exerciseTip: {
          uz: "Fayl o‘qish va yozishda xatolar yuz bermasligi uchun UTF-8 kodlash va sodda strukturalardan boshlang.",
          ru: "Начинайте с простых структур данных и явно указывайте UTF-8 при работе с файлами.",
          en: "Start with simple data structures and specify UTF-8 when reading or writing files.",
        },
        samplePrompt: {
          uz: "Python’da oddiy JSON ro‘yxatni o‘qib, ichidagi elementlarni ekranga chiqaradigan va yangi yozuv qo‘shadigan qisqa namuna kod yoz.",
          ru: "Напиши короткий пример на Python, который читает JSON-список, выводит элементы и добавляет новую запись.",
          en: "Write a short Python example that reads a JSON list, prints its items, and appends a new entry.",
        },
        quiz: {
          question: {
            uz: "Matnli fayllar bilan ishlashda UTF-8 kodlash nima uchun tavsiya etiladi?",
            ru: "Почему при работе с текстовыми файлами рекомендуют кодировку UTF-8?",
            en: "Why is UTF-8 recommended when working with text files?",
          },
          options: {
            uz: [
              "Har xil tillardagi harflar (jumladan o‘zbekcha belgilar) buzilmasligi uchun",
              "Faylni avtomatik o‘chirish uchun",
              "Faqat raqamlarni saqlash uchun",
            ],
            ru: [
              "Чтобы не искажались символы разных языков, включая кириллицу и латиницу",
              "Чтобы автоматически удалять файл",
              "Только для хранения чисел",
            ],
            en: [
              "To preserve characters across languages without corruption",
              "To automatically delete the file",
              "Only to store numbers",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! UTF-8 turli alifbodagi harflarning to‘g‘ri saqlanishi va o‘qilishini ta’minlaydi.",
            ru: "Верно! UTF-8 корректно сохраняет и считывает символы разных алфавитов.",
            en: "Correct! UTF-8 preserves characters across scripts accurately.",
          },
        },
      },
      {
        stepNumber: 3,
        name: {
          uz: "AI API’ga ulanish",
          ru: "Подключение к AI API",
          en: "Connecting to an AI API",
        },
        objective: {
          uz: "API kalitni muhit o‘zgaruvchisidan xavfsiz o‘qib, AI’ga so‘rov yuborish va bo‘sh/xato holatlarni boshqarish.",
          ru: "Безопасно читать API-ключ из переменных окружения, отправлять запрос к ИИ и обрабатывать пустой ввод/ошибки.",
          en: "Read API keys from environment variables, send AI requests, and handle empty input or errors.",
        },
        lesson: {
          uz: "Python dasturini AI modelga ulashda API kalitni muhit o‘zgaruvchisidan (`os.getenv` yoki `.env`) olish, kiruvchi matn bo‘sh emasligini tekshirish va javob kelmasa xatoni chiroyli qayta ishlash muhim.",
          ru: "При подключении к AI API берите ключ из переменных окружения (`os.getenv` или `.env`), проверяйте пустой ввод и аккуратно обрабатывайте ошибки.",
          en: "When calling an AI API, read keys from environment variables (`os.getenv` or `.env`), guard against empty input, and handle errors cleanly.",
        },
        example: {
          uz: "Kodda kalit yozish o‘rniga `os.getenv(\"GEMINI_API_KEY\")` ishlatasiz; agar matn bo‘sh bo‘lsa, API’ga so‘rov yubormasdan foydalanuvchiga xabar chiqarasiz.",
          ru: "Вместо жёстко вшитого ключа используйте `os.getenv(\"GEMINI_API_KEY\")` и не вызывайте API при пустом тексте.",
          en: "Use `os.getenv(\"GEMINI_API_KEY\")` instead of hardcoding keys, and return early on empty input.",
        },
        practiceExercise: {
          uz: "Foydalanuvchidan qisqa savol oladigan, kalit bor-yo‘qligini tekshiradigan va AI javobini ekranga chiqaradigan kichik skript skeletini yozib, bo‘sh matn yuborilganda nima bo‘lishini sinang.",
          ru: "Напишите скелет скрипта с проверкой ключа и пустого ввода и посмотрите, как он ведёт себя при пустой строке.",
          en: "Write a small script skeleton checking for the key and empty input, and test what happens on blank input.",
        },
        task: {
          uz: "Kalitni muhit o‘zgaruvchisidan oladigan va bo‘sh kirishni tekshiradigan minimal skript tuzilmasini yozing.",
          ru: "Напишите минимальную структуру скрипта, берущего ключ из окружения и проверяющего пустой ввод.",
          en: "Write a minimal script structure reading a key from the environment and checking empty input.",
        },
        exerciseTip: {
          uz: "API kalitni kod ichida qoldirmang, muhit o‘zgaruvchisi (env) orqali o‘qing va javob kelmasa xatoni chiroyli ushlang.",
          ru: "Не храните ключи в коде — читайте их из окружения и обрабатывайте ошибки при сбоях.",
          en: "Never hardcode API keys; read from environment variables and handle errors gracefully.",
        },
        samplePrompt: {
          uz: "Python’da foydalanuvchidan savol olib, uni AI modelga yuboradigan va qisqa javobni terminalga chiqaradigan minimal skript tuzilmasini tushuntir.",
          ru: "Объясни минимальную структуру скрипта на Python, который принимает вопрос, отправляет в ИИ и выводит краткий ответ в терминал.",
          en: "Explain a minimal Python script structure that takes a prompt, sends it to an AI model, and prints a concise answer.",
        },
        quiz: {
          question: {
            uz: "API kalitni to‘g‘ridan-to‘g‘ri kod ichiga yozib qo‘yish nima uchun tavsiya etilmaydi?",
            ru: "Почему не стоит записывать API-ключ прямо в исходный код?",
            en: "Why should you avoid hardcoding an API key directly in source code?",
          },
          options: {
            uz: [
              "Kod boshqalarga ko‘ringanda yoki GitHub’ga tushganda kalit oshkor bo‘lib qolishi mumkin",
              "Python faqat bitta kalitni taniydi",
              "Kalit kodni sekinlashtiradi",
            ],
            ru: [
              "Ключ может утечь при передаче кода или публикации на GitHub",
              "Python поддерживает только один ключ",
              "Ключ замедляет выполнение кода",
            ],
            en: [
              "The key can be exposed when sharing code or pushing to GitHub",
              "Python only supports one key",
              "Keys slow down execution",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Maxfiy kalitlarni muhit o‘zgaruvchilarida saqlash xavfsizlikni ta’minlaydi.",
            ru: "Верно! Хранение секретов в переменных окружения защищает ваши ключи.",
            en: "Correct! Storing secrets in environment variables keeps your credentials safe.",
          },
        },
      },
      {
        stepNumber: 4,
        name: {
          uz: "Yakuniy mini-loyiha",
          ru: "Итоговый мини-проект",
          en: "Capstone mini-project",
        },
        objective: {
          uz: "Bitta aniq kirish va bitta aniq natija bilan ishlaydigan minimal matn xulosalovchi yoki savol-javob skriptini yig‘ish.",
          ru: "Собрать минимальный рабочий скрипт суммаризации или Q&A с одним входом и понятным выходом.",
          en: "Build a minimal working summarizer or Q&A script with a clear input and output.",
        },
        lesson: {
          uz: "Yangi AI ilovani bir urinishda katta tizim qilib qurish o‘rniga, avval bitta aniq vazifani (masalan, matnni 3 bandda xulosalash) bajaradigan eng sodda ishlaydigan versiyani yig‘ing, keyin foydalanuvchi qulayligini qo‘shing.",
          ru: "Вместо большой системы с первого захода соберите сначала простой рабочий вариант под одну задачу (например, сводка из 3 пунктов), затем улучшайте.",
          en: "Instead of building a large system upfront, ship a minimal working version for one clear task (like a 3-point summary) first, then iterate.",
        },
        example: {
          uz: "1-versiyada faqat bitta uzun matnni berib, 3 ta qisqa xulosa nuqtasini oluvchi funksiya qilasiz; ishga tushgach, natijani faylga saqlashni qo‘shasiz.",
          ru: "В первой версии функция берёт текст и возвращает 3 пункта сводки; позже можно добавить сохранение в файл.",
          en: "In v1, a function takes text and returns 3 summary bullets; saving to a file can come next.",
        },
        practiceExercise: {
          uz: "Matn kiritilganda qisqa xulosa chiqaradigan kichik loyiha uchun 3–4 bosqichli reja tuzing va asosiy kirish-chiqish funksiyasini yozib ko‘ring.",
          ru: "Составьте план из 3–4 шагов для мини-скрипта суммаризации и напишите основную функцию входа-выхода.",
          en: "Outline a 3–4 step plan for a small summarizer script and write its core input-output function.",
        },
        task: {
          uz: "1 ta kirish matni olib, 3 ta asosiy xulosa qaytaradigan mini-loyiha skeletini va ishga tushirish rejasini tayyorlang.",
          ru: "Подготовьте скелет мини-проекта (входной текст -> 3 пункта сводки) и план запуска.",
          en: "Prepare a mini-project skeleton (input text -> 3 summary points) and a run plan.",
        },
        exerciseTip: {
          uz: "Avval eng sodda ishlaydigan versiyani qiling (1 ta input va 1 ta javob), keyin yaxshilashga o‘ting.",
          ru: "Сначала сделайте самый простой рабочий вариант (1 вход и 1 выход), затем развивайте.",
          en: "Start with the simplest working version (1 input, 1 output), then iterate.",
        },
        samplePrompt: {
          uz: "Kichik matn tahlil qiluvchi loyiha uchun 4 bosqichli arxitektura va birinchi ishga tushirish rejasini tuzib ber.",
          ru: "Составь 4-шаговую архитектуру и план первого запуска для небольшого скрипта анализа текста.",
          en: "Outline a 4-step architecture and first-run plan for a small text-analysis script.",
        },
        quiz: {
          question: {
            uz: "Yangi mini-loyihani boshlashda qaysi yondashuv eng qulay?",
            ru: "Какой подход удобнее при старте нового мини-проекта?",
            en: "Which approach works best when starting a new mini-project?",
          },
          options: {
            uz: [
              "Avval minimal ishlaydigan versiyani qurish, keyin bosqichma-bosqich kengaytirish",
              "Hamma funksiyani bir kunda tugatishga urinib, sinamasdan qoldirish",
              "Faqat dizayn chizib, ishga tushirmaslik",
            ],
            ru: [
              "Сначала сделать минимальный рабочий вариант и развивать по шагам",
              "Пытаться сделать всё за один день без проверки",
              "Ограничиться схемой и не запускать",
            ],
            en: [
              "Build a minimal working version first, then expand step by step",
              "Try to finish everything in a day without testing",
              "Only sketch it without running anything",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Minimal ishlaydigan versiya tez natija ko‘rsatish va xatolarni erta aniqlashga yordam beradi.",
            ru: "Верно! Минимальный рабочий вариант быстрее даёт результат и помогает раньше заметить ошибки.",
            en: "Correct! A minimal working version gives early feedback and surfaces issues sooner.",
          },
        },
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
      uz: "Takrorlanuvchi vazifalarni avtomatlashtirish va aqlli ketma-ketliklar (workflow) qurish.",
      ru: "Автоматизация повторяющихся задач и построение надёжных цепочек действий (workflow).",
      en: "Automating repetitive tasks and building reliable step-by-step workflows.",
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
          uz: "Jarayonni ishga tushiradigan trigger va ketma-ket qadamlarni aniq sxema ko‘rinishida ajratib olish.",
          ru: "Выделять триггер запуска и последовательные шаги в виде понятной схемы.",
          en: "Map out the trigger and sequential steps into a clear workflow diagram.",
        },
        lesson: {
          uz: "Har bir avtomatlashtirish oqimi boshlanish nuqtasiga — triggerga (masalan, yangi xabar, so‘rov yoki belgilangan vaqt) va aniq ketma-ket bosqichlarga tayanadi. Qadamlar aniq bo‘lsa, jarayonni boshqarish va tekshirish oson bo‘ladi.",
          ru: "Любой сценарий опирается на триггер (новое сообщение, запрос или расписание) и чёткие шаги. Когда шаги ясны, процесс проще проверять и поддерживать.",
          en: "Every automation starts from a trigger (a new message, request, or schedule) and runs clear steps. Explicit steps make workflows easier to test and maintain.",
        },
        example: {
          uz: "Trigger: yangi murojaat keldi -> 2-qadam: matnni o‘qi -> 3-qadam: AI qisqa xulosa yozsin -> 4-qadam: mas’ulga yuborilsin.",
          ru: "Триггер: пришла заявка -> Шаг 2: прочитать текст -> Шаг 3: ИИ делает краткую сводку -> Шаг 4: отправить ответственному.",
          en: "Trigger: new request arrives -> Step 2: read text -> Step 3: AI writes short summary -> Step 4: send to owner.",
        },
        practiceExercise: {
          uz: "Kundalik takrorlanadigan 1 ta jarayonni oling va uni «Trigger -> Kiruvchi ma’lumot -> AI ishlovi -> Natija» ko‘rinishida 4 bosqichli sxema qilib yozing.",
          ru: "Возьмите 1 повторяющийся процесс и опишите в 4 шага: «Триггер -> Вход -> Обработка ИИ -> Результат».",
          en: "Pick 1 recurring process and write a 4-step flow: Trigger -> Input -> AI step -> Output.",
        },
        task: {
          uz: "1 ta jarayon uchun trigger va 4 ta ketma-ket bosqichdan iborat sxema yozing.",
          ru: "Опишите триггер и 4 последовательных шага для одного процесса.",
          en: "Write a trigger and 4 sequential steps for 1 workflow.",
        },
        exerciseTip: {
          uz: "Har bir avtomatlashtirishni «Agar [hodisa] bo‘lsa -> [ma’lumotni ol] -> [AI ishlasin] -> [natijani yubor]» ko‘rinishida yozing.",
          ru: "Формулируйте сценарий как: «Если [событие] -> [взять данные] -> [обработать ИИ] -> [отправить результат]».",
          en: "Frame workflows as: If [event] -> [get input] -> [process with AI] -> [send output].",
        },
        samplePrompt: {
          uz: "Yangi so‘rov kelganda uni qabul qilib, qisqa xulosa tayyorlaydigan avtomatlashtirish ssenariysining 4 ta bosqichini yozib ber.",
          ru: "Опиши 4 шага сценария автоматизации, который принимает новый запрос и готовит краткую сводку.",
          en: "Write 4 steps for an automation workflow that takes a new request and produces a short summary.",
        },
        quiz: {
          question: {
            uz: "Avtomatlashtirishda «trigger» nimani bildiradi?",
            ru: "Что означает «триггер» в автоматизации?",
            en: "What does a «trigger» mean in automation?",
          },
          options: {
            uz: [
              "Jarayonni ishga tushiradigan boshlang‘ich hodisa yoki shart",
              "Yakuniy hisobot fayli",
              "Serverni o‘chirish tugmasi",
            ],
            ru: [
              "Начальное событие или условие, запускающее процесс",
              "Итоговый файл отчёта",
              "Кнопка отключения сервера",
            ],
            en: [
              "The initial event or condition that starts the workflow",
              "The final report file",
              "A button that shuts down the server",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Trigger jarayon qachon boshlanishini belgilaydi.",
            ru: "Верно! Триггер определяет момент запуска сценария.",
            en: "Correct! A trigger defines when the workflow starts.",
          },
        },
      },
      {
        stepNumber: 2,
        name: {
          uz: "Ma’lumot oqimi va filtrlash",
          ru: "Поток данных и фильтрация",
          en: "Data flow & filtering",
        },
        objective: {
          uz: "Bo‘sh yoki keraksiz kiruvchi ma’lumotlarni oldindan ajratib, faqat foydali ma’lumotni keyingi bosqichga o‘tkazish.",
          ru: "Отсеивать пустые или нерелевантные данные до шага ИИ и пропускать только нужное.",
          en: "Filter out empty or irrelevant inputs before AI processing so only useful items pass through.",
        },
        lesson: {
          uz: "Avtomatlashtirilgan oqimga keladigan ma’lumotlar doim ham toza yoki foydali bo‘lavermaydi. Bo‘sh xabarlar, ortiqcha belgilar yoki keraksiz yozuvlarni oldindan filtrlash keyingi bosqichlarning aniq va barqaror ishlashini ta’minlaydi.",
          ru: "Входящие данные не всегда полезны или чисты. Предварительная фильтрация пустых и лишних сообщений делает следующие шаги надёжнее.",
          en: "Incoming data is not always clean or relevant. Filtering empty or noisy messages early keeps downstream steps reliable.",
        },
        example: {
          uz: "Faqat «...» yoki bo‘sh satrdan iborat xabar darhol to‘xtatiladi, mazmunli savol yoki murojaat esa AI bosqichiga yuboriladi.",
          ru: "Пустая строка или «...» останавливаются сразу, а осмысленный вопрос уходит на следующий шаг.",
          en: "Empty lines or «...» stop early, while meaningful questions proceed to the AI step.",
        },
        practiceExercise: {
          uz: "5 ta namuna xabar (bo‘sh matn, faqat belgi, foydali savol, uzun murojaat, takroriy xabar) tuzib, qaysilarini o‘tkazib, qaysilarini filtrlash kerakligini belgilang.",
          ru: "Составьте 5 примеров сообщений и отметьте, какие нужно пропустить дальше, а какие отфильтровать.",
          en: "Create 5 sample messages and mark which ones should pass through vs. be filtered out.",
        },
        task: {
          uz: "5 ta namuna xabarni «O‘tkazish» va «Filtrlash» guruhlariga ajratib, qoidasini yozing.",
          ru: "Разделите 5 примеров на «Пропустить» и «Отфильтровать» и сформулируйте правило.",
          en: "Sort 5 sample messages into Pass and Filter and state the rule.",
        },
        exerciseTip: {
          uz: "Bo‘sh yoki keraksiz ma’lumotlarni oldindan filtrlash ortiqcha ishlov va xatolarni kamaytiradi.",
          ru: "Фильтрация пустых и лишних данных заранее снижает лишнюю обработку и ошибки.",
          en: "Filtering empty or irrelevant inputs early reduces wasted runs and errors.",
        },
        samplePrompt: {
          uz: "Kiruvchi foydalanuvchi xabarlaridan spam yoki bo‘sh matnlarni ajratib olish uchun qanday filtrlash qoidalarini qo‘yish mumkinligini ayt.",
          ru: "Подскажи правила фильтрации, чтобы отсеивать пустые или нерелевантные входящие сообщения.",
          en: "Suggest simple filter rules to screen out empty or irrelevant incoming messages.",
        },
        quiz: {
          question: {
            uz: "Ma’lumotni AI bosqichiga yuborishdan oldin filtrlash nima beradi?",
            ru: "Что даёт фильтрация данных до шага с ИИ?",
            en: "What is the benefit of filtering data before the AI step?",
          },
          options: {
            uz: [
              "Keraksiz ma’lumotni kamaytirib, natijani aniqroq qiladi",
              "Barcha matnlarni o‘chirib tashlaydi",
              "Filtrlash faqat rangni o‘zgartiradi",
            ],
            ru: [
              "Убирает лишний шум и повышает точность обработки",
              "Удаляет все сообщения",
              "Только меняет цвет",
            ],
            en: [
              "Reduces noise and improves downstream accuracy",
              "Deletes all messages",
              "Only changes colors",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Toza va saralangan ma’lumot ishlov berishni soddalashtiradi.",
            ru: "Верно! Чистые и отобранные данные упрощают дальнейшую обработку.",
            en: "Correct! Clean, filtered inputs keep processing focused and reliable.",
          },
        },
      },
      {
        stepNumber: 3,
        name: {
          uz: "AI bosqichini jarayonga qo‘shish",
          ru: "Добавление шага ИИ в процесс",
          en: "Adding an AI step to the flow",
        },
        objective: {
          uz: "Avtomatlashtirilgan oqimda AI’dan bir xil tuzilmada (masalan, toifa + qisqa javob) javob olish.",
          ru: "Получать от ИИ внутри сценария ответ в единой структуре (например, категория + краткий ответ).",
          en: "Get structured outputs from AI inside a workflow (e.g., category + short reply).",
        },
        lesson: {
          uz: "Oqim ichida AI’dan aniq vazifa (masalan, murojaat turini aniqlash yoki qisqa javob tayyorlash) so‘ralganda, chiqish formatini oldindan belgilash natijani keyingi bosqichda yoki odam o‘qiganda tushunarli qiladi.",
          ru: "Когда шаг ИИ классифицирует запрос или готовит черновик ответа, заданный формат упрощает чтение и следующие шаги.",
          en: "When an AI step classifies requests or drafts replies, specifying the output format makes results consistent and easy to act on.",
        },
        example: {
          uz: "Har bir murojaatga javoban AI: «Toifa: Muammo | Qisqa javob: ...» ko‘rinishida bir xil qolipda javob qaytaradi.",
          ru: "На каждое обращение ИИ отвечает по шаблону: «Категория: Проблема | Краткий ответ: ...».",
          en: "For each request, AI replies in a consistent format: «Category: Issue | Short reply: ...».",
        },
        practiceExercise: {
          uz: "3 xil foydalanuvchi murojaati bilan promptni sinab ko‘ring va javob har safar bir xil tuzilmada (masalan, Toifa + Qisqa javob) chiqayotganini tekshiring.",
          ru: "Проверьте промпт на 3 разных обращениях и убедитесь, что формат ответа остаётся единым.",
          en: "Test the prompt on 3 different inputs and check that the response format stays consistent.",
        },
        task: {
          uz: "3 xil murojaatni «Savol / Muammo / Taklif»ga ajratib, bir xil formatda javob beradigan promptni sinang.",
          ru: "Проверьте промпт, который делит 3 обращения на «Вопрос / Проблема / Предложение» в едином формате.",
          en: "Test a prompt classifying 3 inputs into Question / Issue / Idea in a consistent format.",
        },
        exerciseTip: {
          uz: "AI javobi qat’iy formatda (masalan, kategoriya + qisqa javob) chiqishi uchun aniq ko‘rsatma bering.",
          ru: "Задайте чёткий шаблон ответа (например, категория + краткий текст).",
          en: "Specify a clear response template (such as category + short reply).",
        },
        samplePrompt: {
          uz: "Mijoz murojaatini 'Savol', 'Muammo' yoki 'Taklif' turiga ajratib, mos javob qoralamasini chiqaradigan ko‘rsatma (prompt) yozib ber.",
          ru: "Напиши промпт, который классифицирует обращение на «Вопрос», «Проблему» или «Предложение» и даёт черновик ответа.",
          en: "Write a prompt that classifies a message as Question, Issue, or Idea and provides a draft reply.",
        },
        quiz: {
          question: {
            uz: "Avtomatlashtirishda AI javob formatini aniq ko‘rsatish nima uchun muhim?",
            ru: "Зачем в автоматизации явно задавать формат ответа ИИ?",
            en: "Why is specifying AI output format important in automation?",
          },
          options: {
            uz: [
              "Keyingi bosqich natijani osongina o‘qishi va tartibli ishlatishi uchun",
              "Format ko‘rsatish javobni bekor qiladi",
              "Bu faqat rasm chizish uchun kerak",
            ],
            ru: [
              "Чтобы следующий шаг или человек легко читал и использовал результат",
              "Формат отменяет ответ",
              "Это нужно только для рисования",
            ],
            en: [
              "So downstream steps or readers can parse and use the output cleanly",
              "Formatting cancels the response",
              "It is only for drawing images",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Belgilangan format natijani keyingi qadamda to‘g‘ri ishlatishga yordam beradi.",
            ru: "Верно! Единый формат помогает надёжно использовать результат дальше.",
            en: "Correct! Consistent formatting keeps downstream steps predictable.",
          },
        },
      },
      {
        stepNumber: 4,
        name: {
          uz: "Yakuniy mini-loyiha",
          ru: "Итоговый мини-проект",
          en: "Capstone mini-project",
        },
        objective: {
          uz: "Tayyor ssenariyni kamida 3 xil test holatida tekshirib, kutilmagan xatolarni oldindan aniqlash.",
          ru: "Проверить сценарий минимум на 3 тестовых случаях, чтобы заранее выявить слабые места.",
          en: "Test your workflow on at least 3 cases to catch edge cases early.",
        },
        lesson: {
          uz: "Tayyor ssenariyni bir nechta sinov holatida (oddiy holat, uzun matn yoki bo‘sh/noto‘g‘ri kirish) tekshirib ko‘rish jarayonning ishonchliligini oshiradi va real ishga tushirishdan oldin kutilmagan xatolarni ko‘rsatadi.",
          ru: "Проверка сценария на нескольких случаях (обычный ввод, длинный текст, пустой/некорректный ввод) повышает надёжность до запуска.",
          en: "Testing across normal, long, and empty/edge inputs improves reliability before running on live data.",
        },
        example: {
          uz: "Ssenariyni 1) oddiy savol, 2) 15 qatorlik matn va 3) bo‘sh xabar bilan qo‘lda sinab, qaysi holatda javob o‘zgarishini ko‘rasiz.",
          ru: "Проверяете сценарий на 1) коротком вопросе, 2) тексте на 15 строк и 3) пустом вводе.",
          en: "Test on 1) a short question, 2) a 15-line text, and 3) an empty message.",
        },
        practiceExercise: {
          uz: "Ssenariy uchun 3 ta test holatini yozing va har birida kutilgan natija bilan haqiqiy natijani solishtiring.",
          ru: "Опишите 3 тестовых случая для сценария и сравните ожидаемый и полученный результат.",
          en: "Write 3 test cases for your workflow and compare expected vs. actual outputs.",
        },
        task: {
          uz: "Oddiy, uzun va bo‘sh/noto‘g‘ri kirish uchun 3 ta test holati tayyorlab, ssenariyni tekshiring.",
          ru: "Подготовьте 3 теста (обычный, длинный и пустой/некорректный ввод) и проверьте сценарий.",
          en: "Prepare 3 test cases (normal, long, and empty/invalid input) and test the workflow.",
        },
        exerciseTip: {
          uz: "Avval 1 ta test ma’lumot bilan qo‘lda sinang, keyin takroriy ishga tushirishga o‘tkazing.",
          ru: "Сначала проверьте вручную на 1 примере, затем переводите в регулярный запуск.",
          en: "Test manually on 1 example first before running repeatedly.",
        },
        samplePrompt: {
          uz: "Boshlang‘ich avtomatlashtirish loyihasini sinash uchun 3 ta test holati (oddiy holat, uzun matn, noto‘g‘ri kirish) tayyorlab ber.",
          ru: "Подготовь 3 тестовых случая (обычный ввод, длинный текст, некорректный ввод) для проверки базовой автоматизации.",
          en: "Create 3 test cases (normal input, long text, invalid input) to test a basic automation.",
        },
        quiz: {
          question: {
            uz: "Ssenariyni ishga tushirishdan oldin turli test holatlarida sinash nimaga yordam beradi?",
            ru: "Зачем тестировать сценарий на разных случаях до запуска?",
            en: "Why test a workflow across varied cases before launch?",
          },
          options: {
            uz: [
              "Kutilmagan kirish ma’lumotlarida yuzaga kelishi mumkin bo‘lgan xatolarni oldindan ko‘rishga",
              "Test qilish faqat vaqt ketkazadi",
              "Sinov faqat dizaynni o‘zgartiradi",
            ],
            ru: [
              "Заранее увидеть проблемы на нестандартных или пустых данных",
              "Тесты только тратят время",
              "Проверка меняет только дизайн",
            ],
            en: [
              "Catch issues on edge or empty inputs before live runs",
              "Testing only wastes time",
              "Testing only changes visual styling",
            ],
          },
          correctIndex: 0,
          explanation: {
            uz: "To‘g‘ri! Turli holatlarda tekshirish jarayonni ancha barqaror qiladi.",
            ru: "Верно! Проверка на разных сценариях делает процесс устойчивее.",
            en: "Correct! Testing edge cases makes workflows more dependable.",
          },
        },
      },
    ],
  },
};