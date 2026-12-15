"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

type GoalKey = "ai-basics" | "python-ai" | "automation";
type LevelKey = "beginner" | "basics" | "builder";

type QuizItem = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

type ModuleItem = {
  step: string;
  name: string;
  lesson: string;
  practiceExercise: string;
  task: string;
  exerciseTip: string;
  samplePrompt: string;
  quiz: QuizItem;
};

const STORAGE_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";

const levelLabels: Record<LevelKey, string> = {
  beginner: "Noldan boshlayman (tajribam yo‘q)",
  basics: "Boshlang‘ich tushuncham bor",
  builder: "Ozroq kod / vositalar bilan ishlaganman",
};

const roadmaps: Record<
  GoalKey,
  {
    title: string;
    subtitle: string;
    modules: ModuleItem[];
  }
> = {
  "ai-basics": {
    title: "AI Asoslari va Amaliy Prompt / Ish oqimlari",
    subtitle:
      "Kundalik vazifalar, matn, tahlil va rejalashtirishda AI vositalaridan samarali foydalanish.",
    modules: [
      {
        step: "1-modul",
        name: "AI qanday ishlaydi va asosiy tushunchalar",
        lesson:
          "Til modellari so‘z va tokenlar ketma-ketligidagi ehtimollikka tayanib javob tuzadi. Ular g‘oya berish, qoralama yozish va matnni qayta ishlashda juda tezkor, ammo fakt, sana, raqam yoki huquqiy/tibbiy jihatlarni tekshirish har doim foydalanuvchining zimmasida bo‘ladi.",
        practiceExercise:
          "Bitta kundalik mavzuda (masalan, sayohat yoki o‘qish rejasini tuzish) AI’dan javob oling, keyin undagi 2 ta da’voning qaysi qismi umumiy maslahat-u, qaysi qismi aniqlashtirishni talab qilishini ajratib yozing.",
        task: "AI model imkoniyatlari va cheklovlarini amalda solishtiring.",
        exerciseTip:
          "AI javobini tayyor haqiqat emas, balki tez tayyorlanadigan qoralama deb ko‘ring va muhim faktlarni albatta tekshiring.",
        samplePrompt:
          "Menga sun'iy intellektning 3 ta kuchli tomoni va 3 ta cheklovini oddiy kundalik misollar bilan tushuntirib ber. Har birini 2 gapdan oshirma.",
        quiz: {
          question:
            "AI bergan muhim fakt yoki sanani ishlatishdan oldin nima qilish eng to‘g‘ri?",
          options: [
            "Darhol ishonchli manba sifatida to‘g‘ridan-to‘g‘ri ishlatish",
            "Asl manba yoki ishonchli ma’lumot bilan tekshirib ko‘rish",
            "Savolni faqat boshqa rangda qayta yozish",
          ],
          correctIndex: 1,
          explanation:
            "To‘g‘ri! Modellarda xato yoki taxmin ehtimoli bo‘lishi mumkin, shuning uchun muhim ma’lumotlarni tekshirish muhim.",
        },
      },
      {
        step: "2-modul",
        name: "Aniq va natijador prompt yozish",
        lesson:
          "Samarali promptda uchta tayanch bo‘ladi: kim bo‘lib javob berish (rol), vaziyat va maqsad (kontekst) hamda javob ko‘rinishi (jadval, ro‘yxat, qisqa xulosa). Savol qanchalik aniq bo‘lsa, qayta so‘rashga shuncha kam vaqt ketadi.",
        practiceExercise:
          "Avval «Menga o‘qish rejasini tuzib ber» deb oddiy so‘rov yuboring, keyin unga rol (metodist), muddat (7 kun) va format (jadval) qo‘shib ikkinchi prompt yozing va ikki natijani solishtiring.",
        task: "Rol, kontekst va format berib 5 ta amaliy prompt tayyorlang.",
        exerciseTip:
          "Promptda rol, vaziyat va javob formatini (jadval, ro‘yxat, qisqa matn) aniq ayting.",
        samplePrompt:
          "Sen o‘quv metodisti bo‘lib ishlagin. Men o‘rganish jadvali tuzmoqchiman. 1 haftalik sodda o‘quv rejasini jadval ko‘rinishida yozib ber.",
        quiz: {
          question: "Qaysi prompt natijani aniq va foydaliroq qiladi?",
          options: [
            "«Menga yordam ber»",
            "«Sen o‘quv metodistisan; 1 haftalik o‘rganish rejasini jadval ko‘rinishida, har kuni 45 daqiqaga mo‘ljallab yoz»",
            "«Batafsilroq qilib hammasini ayt»",
          ],
          correctIndex: 1,
          explanation:
            "To‘g‘ri! Rol, vaqt chegarasi va javob formati aniq ko‘rsatilganda natija ancha aniq chiqadi.",
        },
      },
      {
        step: "3-modul",
        name: "Tahlil, xulosa va ish oqimlari",
        lesson:
          "Uzun maqola, hisobot yoki eslatmalarni biryo‘la barcha savollarga javob berishga majburlash o‘rniga jarayonni ikki bosqichga bo‘ling: 1) asosiy fikrlarni ajratib olish, 2) ulardan aniq harakat rejasini tuzish.",
        practiceExercise:
          "Taxminan 15–20 qatorlik matn yoki dars konspektini oling; avval 5 ta asosiy fikrni chiqartiring, keyin faqat shu fikrlarga tayangan 3 ta amaliy qadam yozdiring.",
        task: "Katta matn yoki jadvalni qisqartirish va reja tuzish mashqini bajaring.",
        exerciseTip:
          "Katta ma’lumotni biryo‘la tashlash o‘rniga avval asosiy g‘oyalarni ajratib oling, keyin harakat rejasiga aylantiring.",
        samplePrompt:
          "Quyidagi matndan 5 ta eng muhim fikrni ajratib ol va ularga asoslanib bugun bajarish mumkin bo‘lgan 3 ta aniq qadam yoz: [matnni shu yerga qo‘ying]",
        quiz: {
          question:
            "Katta matn bilan ishlashda qanday ketma-ketlik samaraliroq?",
          options: [
            "Avval asosiy g‘oyalarni ajratish, keyin ulardan amaliy reja tuzish",
            "Matnni umuman o‘qimasdan faqat tasodifiy jumlani olish",
            "Barcha gaplarni bir xil uzunlikda qayta yozishni so‘rash",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Bosqichma-bosqich tahlil va xulosa olish muhim fikrlarning yo‘qolmasligini ta’minlaydi.",
        },
      },
      {
        step: "4-modul",
        name: "Yakuniy amaliy mini-loyiha",
        lesson:
          "Haqiqiy ko‘nikma bir martalik yaxshi javobda emas, balki har hafta takror ishlatish mumkin bo‘lgan tayyor ish oqimida (shablonda) ko‘rinadi. Qoidani bir marta aniqlang va kamida ikki xil vazifalar ro‘yxati bilan sinab ko‘ring.",
        practiceExercise:
          "Haftalik vazifalaringizni tartiblash uchun tayyor prompt shablonini saqlab qo‘ying va uni kamida 2 marta turli vazifalar ro‘yxati bilan ishlatib ko‘ring.",
        task: "O‘z kundalik yoki o‘quv ishingiz uchun tayyor AI ish oqimi yarating.",
        exerciseTip:
          "Bir marta ishlaydigan prompt emas, balki har hafta qayta ishlata oladigan tayyor shablon yarating.",
        samplePrompt:
          "Mening haftalik vazifalarimni tartiblash uchun yordamchi bo‘l. Men senga vazifalar ro‘yxatini yuboraman, sen ularni muhimlik bo‘yicha 3 guruhga bo‘lib, bugungi 1-navbatdagi ishni ko‘rsat.",
        quiz: {
          question: "Mini-loyihani yakunlashning eng yaxshi mezoni nima?",
          options: [
            "Faqat bir marta sinab, keyin unutish",
            "O‘zingizning real vazifangizda ishlaydigan va qayta qo‘llash mumkin bo‘lgan shablon hosil qilish",
            "Imkon qadar uzun matn yozish",
          ],
          correctIndex: 1,
          explanation:
            "To‘g‘ri! Real vazifada sinab ko‘rilgan va qayta ishlatish mumkin bo‘lgan shablon amaliy qiymat beradi.",
        },
      },
    ],
  },
  "python-ai": {
    title: "Python + AI Ilovalar",
    subtitle:
      "Python dasturlash asoslari va AI imkoniyatlarini birlashtirib foydali dasturlar qurish.",
    modules: [
      {
        step: "1-modul",
        name: "Python asoslari va muhit",
        lesson:
          "O‘zgaruvchilar, shartlar (`if/else`), ro‘yxatlar va funksiyalar (`def`) har qanday Python dasturining asosidir. Kichik funksiyani alohida yozib tekshirib olish keyinchalik kattaroq ilovadagi xatolarni tez topishga yordam beradi.",
        practiceExercise:
          "Ism va darajani qabul qilib, mos matn qaytaradigan `greet_learner(name, level)` funksiyasini yozing va uni 3 xil qiymat (`beginner`, `basics`, `builder`) bilan sinab ko‘ring.",
        task: "O‘zgaruvchilar, ro‘yxatlar, shartlar va funksiyalar bilan mashq qiling.",
        exerciseTip:
          "Avval kichik funksiyalar yozib, ularni alohida sinab ko‘ring — keyin ularni bitta dasturga birlashtiring.",
        samplePrompt:
          "Menga Python’da foydalanuvchi ismini va darajasini qabul qilib, unga mos salomlashuv qaytaradigan sodda funksiya yozib ber va har bir qatorini izohla.",
        quiz: {
          question:
            "Nima uchun dasturni kichik funksiyalarga bo‘lib yozish foydali?",
          options: [
            "Har bir bo‘lakni alohida sinash va xatoni topish oson bo‘ladi",
            "Kod faqat uzunroq ko‘rinishi uchun",
            "Funksiyalar dasturni avtomatik tarjima qiladi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Kichik funksiyalar kodni o‘qish, tekshirish va qayta ishlatishni ancha osonlashtiradi.",
        },
      },
      {
        step: "2-modul",
        name: "Ma’lumotlar va fayllar bilan ishlash",
        lesson:
          "Amaliy skriptlar ko‘pincha `.txt` yoki `.json` fayllardagi ma’lumotlarni o‘qiydi, o‘zgartiradi va qayta saqlaydi. Fayl strukturasini tartibli tutish va UTF-8 kodlashni ishlatish matn buzilmasligini ta’minlaydi.",
        practiceExercise:
          "3 ta qisqa eslatma yoki vazifadan iborat `tasks.json` fayl yarating, uni Python orqali o‘qing, yangi vazifa qo‘shing va faylga qayta yozib qo‘ying.",
        task: "Matn va JSON ma’lumotlarni o‘qish hamda qayta ishlash skripti yozing.",
        exerciseTip:
          "Fayl o‘qish va yozishda xatolar yuz bermasligi uchun UTF-8 kodlash va sodda strukturalardan boshlang.",
        samplePrompt:
          "Python’da oddiy JSON ro‘yxatni o‘qib, ichidagi elementlarni ekranga chiqaradigan va yangi yozuv qo‘shadigan qisqa namuna kod yoz.",
        quiz: {
          question:
            "Matnli fayllar bilan ishlashda UTF-8 kodlash nima uchun tavsiya etiladi?",
          options: [
            "Har xil tillardagi harflar (jumladan o‘zbekcha belgilar) buzilmasligi uchun",
            "Faylni avtomatik o‘chirish uchun",
            "Faqat raqamlarni saqlash uchun",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! UTF-8 turli alifbodagi harflarning to‘g‘ri saqlanishi va o‘qilishini ta’minlaydi.",
        },
      },
      {
        step: "3-modul",
        name: "AI API’ga ulanish",
        lesson:
          "Python dasturini AI modelga ulashda API kalitni muhit o‘zgaruvchisidan (`os.getenv` yoki `.env`) olish, kiruvchi matn bo‘sh emasligini tekshirish va javob kelmasa xatoni chiroyli qayta ishlash muhim.",
        practiceExercise:
          "Foydalanuvchidan qisqa savol oladigan, kalit bor-yo‘qligini tekshiradigan va AI javobini ekranga chiqaradigan kichik skript skeletini yozib, bo‘sh matn yuborilganda nima bo‘lishini sinang.",
        task: "Kod ichidan matn yuborib, javobni ekranga chiqaradigan dastur tuzing.",
        exerciseTip:
          "API kalitni kod ichida qoldirmang, muhit o‘zgaruvchisi (env) orqali o‘qing va javob kelmasa xatoni chiroyli ushlang.",
        samplePrompt:
          "Python’da foydalanuvchidan savol olib, uni AI modelga yuboradigan va qisqa javobni terminalga chiqaradigan minimal skript tuzilmasini tushuntir.",
        quiz: {
          question:
            "API kalitni to‘g‘ridan-to‘g‘ri kod ichiga yozib qo‘yish nima uchun tavsiya etilmaydi?",
          options: [
            "Kod boshqalarga ko‘ringanda yoki GitHub’ga tushganda kalit oshkor bo‘lib qolishi mumkin",
            "Python faqat bitta kalitni taniydi",
            "Kalit kodni sekinlashtiradi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Maxfiy kalitlarni muhit o‘zgaruvchilarida saqlash xavfsizlikni ta’minlaydi.",
        },
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        lesson:
          "Yangi AI ilovani bir urinishda katta tizim qilib qurish o‘rniga, avval bitta aniq vazifani (masalan, matnni 3 bandda xulosalash) bajaradigan eng sodda ishlaydigan versiyani yig‘ing, keyin foydalanuvchi qulayligini qo‘shing.",
        practiceExercise:
          "Matn kiritilganda qisqa xulosa chiqaradigan kichik loyiha uchun 3–4 bosqichli reja tuzing va asosiy kirish-chiqish funksiyasini yozib ko‘ring.",
        task: "Savol-javob yoki matn tahlil qiluvchi kichik veb/konsol ilova yarating.",
        exerciseTip:
          "Avval eng sodda ishlaydigan versiyani qiling (1 ta input va 1 ta javob), keyin yaxshilashga o‘ting.",
        samplePrompt:
          "Kichik matn tahlil qiluvchi loyiha uchun 4 bosqichli arxitektura va birinchi ishga tushirish rejasini tuzib ber.",
        quiz: {
          question:
            "Yangi mini-loyihani boshlashda qaysi yondashuv eng qulay?",
          options: [
            "Avval minimal ishlaydigan versiyani qurish, keyin bosqichma-bosqich kengaytirish",
            "Hamma funksiyani bir kunda tugatishga urinib, sinamasdan qoldirish",
            "Faqat dizayn chizib, ishga tushirmaslik",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Minimal ishlaydigan versiya tez natija ko‘rsatish va xatolarni erta aniqlashga yordam beradi.",
        },
      },
    ],
  },
  automation: {
    title: "AI Avtomatlashtirish va Agentlar",
    subtitle:
      "Takrorlanuvchi vazifalarni avtomatlashtirish va aqlli ketma-ketliklar (workflow) qurish.",
    modules: [
      {
        step: "1-modul",
        name: "Avtomatlashtirish mantiqi va triggerlar",
        lesson:
          "Har bir avtomatlashtirish oqimi boshlanish nuqtasiga — triggerga (masalan, yangi xabar, so‘rov yoki belgilangan vaqt) va aniq ketma-ket bosqichlarga tayanadi. Qadamlar aniq bo‘lsa, jarayonni boshqarish va tekshirish oson bo‘ladi.",
        practiceExercise:
          "Kundalik takrorlanadigan 1 ta jarayonni oling va uni «Trigger -> Kiruvchi ma’lumot -> AI ishlovi -> Natija» ko‘rinishida 4 bosqichli sxema qilib yozing.",
        task: "Qaysi jarayon qachon va qanday ishga tushishini sxema qilib chizing.",
        exerciseTip:
          "Har bir avtomatlashtirishni «Agar [hodisa] bo‘lsa -> [ma’lumotni ol] -> [AI ishlasin] -> [natijani yubor]» ko‘rinishida yozing.",
        samplePrompt:
          "Yangi so‘rov kelganda uni qabul qilib, qisqa xulosa tayyorlaydigan avtomatlashtirish ssenariysining 4 ta bosqichini yozib ber.",
        quiz: {
          question: "Avtomatlashtirishda «trigger» nimani bildiradi?",
          options: [
            "Jarayonni ishga tushiradigan boshlang‘ich hodisa yoki shart",
            "Yakuniy hisobot fayli",
            "Serverni o‘chirish tugmasi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Trigger jarayon qachon boshlanishini belgilaydi.",
        },
      },
      {
        step: "2-modul",
        name: "Ma’lumot oqimi va filtrlash",
        lesson:
          "Avtomatlashtirilgan oqimga keladigan ma’lumotlar doim ham toza yoki foydali bo‘lavermaydi. Bo‘sh xabarlar, ortiqcha belgilar yoki keraksiz yozuvlarni oldindan filtrlash keyingi bosqichlarning aniq va barqaror ishlashini ta’minlaydi.",
        practiceExercise:
          "5 ta namuna xabar (bo‘sh matn, faqat belgi, foydali savol, uzun murojaat, takroriy xabar) tuzib, qaysilarini o‘tkazib, qaysilarini filtrlash kerakligini belgilang.",
        task: "Kiruvchi ma’lumotni tozalash va kerakli qismini ajratish qoidasini tuzing.",
        exerciseTip:
          "Bo‘sh yoki keraksiz ma’lumotlarni oldindan filtrlash ortiqcha ishlov va xatolarni kamaytiradi.",
        samplePrompt:
          "Kiruvchi foydalanuvchi xabarlaridan spam yoki bo‘sh matnlarni ajratib olish uchun qanday filtrlash qoidalarini qo‘yish mumkinligini ayt.",
        quiz: {
          question:
            "Ma’lumotni AI bosqichiga yuborishdan oldin filtrlash nima beradi?",
          options: [
            "Keraksiz ma’lumotni kamaytirib, natijani aniqroq qiladi",
            "Barcha matnlarni o‘chirib tashlaydi",
            "Filtrlash faqat rangni o‘zgartiradi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Toza va saralangan ma’lumot ishlov berishni soddalashtiradi.",
        },
      },
      {
        step: "3-modul",
        name: "AI bosqichini jarayonga qo‘shish",
        lesson:
          "Oqim ichida AI’dan aniq vazifa (masalan, murojaat turini aniqlash yoki qisqa javob tayyorlash) so‘ralganda, chiqish formatini oldindan belgilash natijani keyingi bosqichda yoki odam o‘qiganda tushunarli qiladi.",
        practiceExercise:
          "3 xil foydalanuvchi murojaati bilan promptni sinab ko‘ring va javob har safar bir xil tuzilmada (masalan, Toifa + Qisqa javob) chiqayotganini tekshiring.",
        task: "Xabar yoki ma’lumotni avtomatik tasniflash va javob tayyorlashni ulang.",
        exerciseTip:
          "AI javobi qat’iy formatda (masalan, kategoriya + qisqa javob) chiqishi uchun aniq ko‘rsatma bering.",
        samplePrompt:
          "Mijoz murojaatini 'Savol', 'Muammo' yoki 'Taklif' turiga ajratib, mos javob qoralamasini chiqaradigan ko‘rsatma (prompt) yozib ber.",
        quiz: {
          question:
            "Avtomatlashtirishda AI javob formatini aniq ko‘rsatish nima uchun muhim?",
          options: [
            "Keyingi bosqich natijani osongina o‘qishi va tartibli ishlatishi uchun",
            "Format ko‘rsatish javobni bekor qiladi",
            "Bu faqat rasm chizish uchun kerak",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Belgilangan format natijani keyingi qadamda to‘g‘ri ishlatishga yordam beradi.",
        },
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        lesson:
          "Tayyor ssenariyni bir nechta sinov holatida (oddiy holat, uzun matn yoki bo‘sh/noto‘g‘ri kirish) tekshirib ko‘rish jarayonning ishonchliligini oshiradi va real ishga tushirishdan oldin kutilmagan xatolarni ko‘rsatadi.",
        practiceExercise:
          "Ssenariy uchun 3 ta test holatini yozing va har birida kutilgan natija bilan haqiqiy natijani solishtiring.",
        task: "Bir boshdan oxirigacha ishlaydigan oddiy avtomatlashtirish ssenariysini sinang.",
        exerciseTip:
          "Avval 1 ta test ma’lumot bilan qo‘lda sinang, keyin takroriy ishga tushirishga o‘tkazing.",
        samplePrompt:
          "Boshlang‘ich avtomatlashtirish loyihasini sinash uchun 3 ta test holati (oddiy holat, uzun matn, noto‘g‘ri kirish) tayyorlab ber.",
        quiz: {
          question:
            "Ssenariyni ishga tushirishdan oldin turli test holatlarida sinash nimaga yordam beradi?",
          options: [
            "Kutilmagan kirish ma’lumotlarida yuzaga kelishi mumkin bo‘lgan xatolarni oldindan ko‘rishga",
            "Test qilish faqat vaqt ketkazadi",
            "Sinov faqat dizaynni o‘zgartiradi",
          ],
          correctIndex: 0,
          explanation:
            "To‘g‘ri! Turli holatlarda tekshirish jarayonni ancha barqaror qiladi.",
        },
      },
    ],
  },
};

function isGoalKey(val: string | null | undefined): val is GoalKey {
  return val === "ai-basics" || val === "python-ai" || val === "automation";
}

function isLevelKey(val: string | null | undefined): val is LevelKey {
  return val === "beginner" || val === "basics" || val === "builder";
}

function RoadmapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawGoal = searchParams.get("goal");
  const rawLevel = searchParams.get("level");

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

  useEffect(() => {
    let savedGoal: GoalKey | null = null;
    let savedLevel: LevelKey | null = null;

    try {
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

  const current = roadmaps[goal];

  const toggleModule = (moduleKey: string) => {
    setCompletedIds((prev) => {
      const exists = prev.includes(moduleKey);
      const next = exists
        ? prev.filter((item) => item !== moduleKey)
        : [...prev, moduleKey];

      try {
        window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // xato bo'lsa jim o'tkazib yuboramiz
      }

      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
    setSelectedAnswers({});
    try {
      window.localStorage.removeItem(COMPLETED_KEY);
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // xato bo'lsa jim o'tkazib yuboramiz
    }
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

  const handleSelectAnswer = (moduleKey: string, optionIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [moduleKey]: optionIdx,
    }));
  };

  const currentCompletedCount = current.modules.filter((_, idx) =>
    completedIds.includes(`${goal}-${idx}`)
  ).length;

  return (
    <section className="mx-auto max-w-4xl px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          O‘quv yo‘l xaritasi (MVP)
        </span>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link
            href="/assessment"
            className="text-indigo-300 transition hover:text-indigo-200"
          >
            ← Darajani qayta aniqlash
          </Link>
          <button
            type="button"
            onClick={handleResetProgress}
            className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
          >
            Natijani tozalash va qayta boshlash
          </button>
        </div>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {current.title}
      </h1>
      <p className="mt-3 leading-relaxed text-slate-400">{current.subtitle}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="inline-block rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs text-slate-300">
          Tanlangan daraja:{" "}
          <span className="font-semibold text-white">{levelLabels[level]}</span>
        </div>
        <div className="inline-block rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-indigo-200">
          Bajarildi: {currentCompletedCount} / {current.modules.length} modul
        </div>
      </div>

      <div className="mt-8 grid gap-4">
        {current.modules.map((mod, idx) => {
          const moduleKey = `${goal}-${idx}`;
          const isDone = completedIds.includes(moduleKey);
          const isExerciseOpen = openExerciseIdx === idx;
          const chosenOption = selectedAnswers[moduleKey];
          const hasAnswered = typeof chosenOption === "number";
          const isCorrect =
            hasAnswered && chosenOption === mod.quiz.correctIndex;

          return (
            <div
              key={mod.step}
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
                  {mod.step} {isDone ? "• Bajarilgan" : ""}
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
                      ? "Mashq va testni yopish"
                      : "Dars, mashq va tekshiruv"}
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
                    {isDone ? "✓ Bajarildi" : "Bajarildi deb belgilash"}
                  </button>
                </div>
              </div>

              <h2 className="mt-2 text-xl font-bold text-white">{mod.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong>Qisqa dars:</strong> {mod.lesson}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong>Amaliy mashq:</strong> {mod.practiceExercise}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong>Amaliy vazifa:</strong> {mod.task}
              </p>

              {isExerciseOpen && (
                <div className="mt-4 space-y-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm">
                  <p className="text-slate-300">
                    <strong className="text-indigo-300">
                      Amaliy mashq ko‘rsatmasi:
                    </strong>{" "}
                    {mod.exerciseTip}
                  </p>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-400">
                        Sinash uchun tayyor prompt:
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(mod.samplePrompt, idx)}
                        className="rounded bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                      >
                        {copiedIdx === idx ? "Nusxalandi!" : "Nusxalash"}
                      </button>
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-indigo-100">
                      {mod.samplePrompt}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                      Bilimni tekshiradigan savol
                    </p>
                    <p className="mt-1.5 font-medium text-white">
                      {mod.quiz.question}
                    </p>

                    <div className="mt-3 grid gap-2">
                      {mod.quiz.options.map((opt, optIdx) => {
                        const isPicked = chosenOption === optIdx;
                        return (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => handleSelectAnswer(moduleKey, optIdx)}
                            className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition ${
                              isPicked
                                ? optIdx === mod.quiz.correctIndex
                                  ? "border-emerald-500 bg-emerald-600/20 text-emerald-100"
                                  : "border-rose-500 bg-rose-600/20 text-rose-100"
                                : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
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
                            ? "Natija: To‘g‘ri!"
                            : "Natija: Qayta urinib ko‘ring."}
                        </strong>{" "}
                        {mod.quiz.explanation}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function RoadmapPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/assessment" className="text-slate-300 hover:text-white">
              Assessment
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white">
              Bosh sahifa
            </Link>
          </div>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-6 py-14 text-slate-400">
            Yo‘l xaritasi yuklanmoqda...
          </div>
        }
      >
        <RoadmapContent />
      </Suspense>
    </main>
  );
}