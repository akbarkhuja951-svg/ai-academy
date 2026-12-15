"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Level = "beginner" | "basics" | "builder";
type Goal = "ai-basics" | "python-ai" | "automation";

const STORAGE_KEY = "ai_academy_assessment_v1";
const AVAILABLE_GOALS: Goal[] = ["ai-basics", "python-ai", "automation"];

type GuidanceItem = {
  summary: string;
  firstStep: string;
  tip: string;
};

const goalLevelGuidanceMap: Record<Goal, Record<Level, GuidanceItem>> = {
  "ai-basics": {
    beginner: {
      summary:
        "AI’ni oddiy tilda tushunish, xavfsiz sinab ko‘rish va kundalik kichik vazifalarda yordamchi sifatida ishlatish.",
      firstStep:
        "1-modul (Noldan): AI nima qila oladi va nima qila olmaydi — oddiy kundalik savol-javob bilan 3 ta misolni solishtiring.",
      tip: "Avval mukammal prompt izlamang: oddiy gap yozing va javobni qanday aniqlashtirish mumkinligini ko‘ring.",
    },
    basics: {
      summary:
        "Tartibsiz tajribani tizimlashtirish, promptga aniq rol/kontekst/format berish va javob sifatini oshirish.",
      firstStep:
        "1–2-modul (Asosiy): Oldingi AI javoblaringizdagi eng ko‘p uchragan kamchilikni toping va unga aniq shart qo‘shib qayta yozing.",
      tip: "Har safar natija o‘rtacha chiqsa, sababini modeldan emas, avval savoldagi noaniqlikdan qidiring.",
    },
    builder: {
      summary:
        "Tezroq amaliy natijaga o‘tish, ko‘p bosqichli ish oqimlarini (workflow) yig‘ish va takrorlanuvchi vazifalarni standartlashtirish.",
      firstStep:
        "1–3-modul (Amaliy tezlashtirilgan): Bitta takrorlanuvchi vazifa uchun 2 bosqichli prompt zanjiri (tahlil -> tayyor natija) tuzing.",
      tip: "Bir martalik natijada to‘xtab qolmay, uni boshqa kirish ma’lumotlari bilan ham barqaror ishlaydigan shablonga aylantiring.",
    },
  },
  "python-ai": {
    beginner: {
      summary:
        "Dasturlash muhitini o‘rnatish, o‘zgaruvchilar, ro‘yxatlar va sodda funksiyalar orqali Python’ning asosiy mantiqini tushunish.",
      firstStep:
        "1-modul (Noldan): Ism va darajani qabul qilib, qisqa salomlashuv qaytaradigan 1 ta sodda funksiya yozib, terminalda ishga tushiring.",
      tip: "Kodni yodlashga urinmang: har safar 5–10 qatorlik kichik misol yozib, natijani darhol ko‘ring.",
    },
    basics: {
      summary:
        "Fayl/JSON ma’lumotlar bilan ishlash, xatolarni to‘g‘ri ushlash va AI API orqali matn yuborib javob olishni o‘rganish.",
      firstStep:
        "2–3-modul (Asosiy): Oddiy matn yoki JSON faylni o‘qib, natijani ekranga chiqaradigan kichik skript tayyorlang.",
      tip: "API kalitni kod ichiga yozmang — muhit o‘zgaruvchisidan (`.env`) o‘qishni odat qiling.",
    },
    builder: {
      summary:
        "AI API’ga ulangan kichik foydali utilita yoki mini-ilovani tez yig‘ish, kirish/chiqishni barqarorlashtirish va kengaytirish.",
      firstStep:
        "3–4-modul (Amaliy tezlashtirilgan): Foydalanuvchi matnini qabul qilib, uni xulosalaydigan yoki tasniflaydigan minimal skript/ilova yig‘ing.",
      tip: "Avval faqat 1 ta kirish va 1 ta aniq chiqish bilan ishlaydigan minimal versiyani ishga tushiring, keyin yangi funksiya qo‘shing.",
    },
  },
  automation: {
    beginner: {
      summary:
        "Jarayonlarni avtomatlashtirish mantiqini tushunish: qanday hodisa (trigger) jarayonni boshlashi va qadamlar qanday ketma-ket ishlashini ko‘rish.",
      firstStep:
        "1-modul (Noldan): Kundalik takrorlanadigan 1 ta vazifani tanlab, «Hodisa -> Kirish -> AI ishlovi -> Natija» sxemasini qog‘oz yoki matnda yozing.",
      tip: "Avval murakkab agent emas, faqat 2–3 qadamli oddiy avtomatlashtirish zanjiridan boshlang.",
    },
    basics: {
      summary:
        "Kiruvchi ma’lumotlarni filtrlash, AI bosqichiga aniq format berish va murojaat/xabarlarni tartibli tasniflashni o‘rganish.",
      firstStep:
        "2–3-modul (Asosiy): Kiruvchi matnni tozalash va uni aniq toifalarga (masalan, Savol / Muammo / Taklif) ajratadigan prompt qoidasini tuzing.",
      tip: "Bo‘sh yoki keraksiz ma’lumotlarni oldindan filtrlash ham xatolarni, ham ortiqcha ishlovni kamaytiradi.",
    },
    builder: {
      summary:
        "To‘liq ssenariy (workflow) va agent mantiqini sinash, turli test holatlarida tekshirish hamda barqaror ishlashini ta’minlash.",
      firstStep:
        "3–4-modul (Amaliy tezlashtirilgan): Tayyor ssenariyni kamida 3 xil kirish (oddiy holat, uzun matn, noto‘g‘ri/bo‘sh kirish) bilan tekshirib ko‘ring.",
      tip: "Avtomatik ishga tushirishdan oldin har bir bosqichni alohida test ma’lumot bilan qo‘lda sinab oling.",
    },
  },
};

const levelLabel: Record<Level, string> = {
  beginner: "Noldan boshlayman (tajribam yo‘q)",
  basics: "Boshlang‘ich tushuncham bor",
  builder: "Ozroq kod / vositalar bilan ishlaganman",
};

export default function AssessmentPage() {
  const [level, setLevel] = useState<Level>("beginner");
  const [goal, setGoal] = useState<Goal>("ai-basics");
  const [submitted, setSubmitted] = useState(false);

  const roadmapMap: Record<
    Goal,
    { title: string; focus: string; available: boolean }
  > = {
    "ai-basics": {
      title: "AI Asoslari va Amaliy Prompt / Ish oqimlari",
      focus:
        "AI’ni kundalik va ish vazifalarida to‘g‘ri qo‘llash, tahlil va natija olish.",
      available: true,
    },
    "python-ai": {
      title: "Python + AI Ilovalar",
      focus:
        "Python asoslari, fayl/JSON ishlov berish, API’lar va AI bilan ishlaydigan kichik loyihalar.",
      available: true,
    },
    automation: {
      title: "AI Avtomatlashtirish va Agentlar",
      focus:
        "Jarayonlarni avtomatlashtirish, ma’lumot oqimlari va amaliy bot/workflow loyihalari.",
      available: true,
    },
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as {
        level?: Level;
        goal?: Goal;
        submitted?: boolean;
      };

      if (
        parsed.level === "beginner" ||
        parsed.level === "basics" ||
        parsed.level === "builder"
      ) {
        setLevel(parsed.level);
      }

      if (parsed.goal && AVAILABLE_GOALS.includes(parsed.goal)) {
        setGoal(parsed.goal);
      } else {
        setGoal("ai-basics");
      }

      if (parsed.submitted) {
        setSubmitted(true);
      }
    } catch {
      // localStorage o'qishda xato bo'lsa jim o'tkazib yuboramiz
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const activeGoal: Goal = AVAILABLE_GOALS.includes(goal) ? goal : "ai-basics";
    setGoal(activeGoal);
    setSubmitted(true);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ level, goal: activeGoal, submitted: true })
      );
    } catch {
      // localStorage yozishda xato bo'lsa jim o'tkazib yuboramiz
    }
  };

  const activeGoalKey: Goal = AVAILABLE_GOALS.includes(goal) ? goal : "ai-basics";
  const recommended = roadmapMap[activeGoalKey];
  const currentGuidance = goalLevelGuidanceMap[activeGoalKey][level];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/roadmap" className="text-slate-300 hover:text-white">
              Yo‘l xaritasi
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white">
              Bosh sahifa
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-14">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          AI Assessment (MVP)
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Boshlang‘ich daraja va maqsadni aniqlash
        </h1>
        <p className="mt-3 text-slate-400">
          Darajangiz va tanlagan yo‘nalishingizga qarab shaxsiy tavsiya va birinchi qadam shakllantiriladi. Natija brauzerda saqlanadi.
        </p>

        <form
          onSubmit={handleSave}
          className="mt-8 space-y-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8"
        >
          <div>
            <label className="block text-base font-semibold text-white">
              1. Hozirgi darajangiz qanday?
            </label>
            <div className="mt-3 grid gap-3">
              {(["beginner", "basics", "builder"] as Level[]).map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    setLevel(item);
                    setSubmitted(false);
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                    level === item
                      ? "border-indigo-500 bg-indigo-600/20 text-white"
                      : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {levelLabel[item]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-base font-semibold text-white">
              2. Qaysi yo‘nalishni tanlaysiz?
            </label>
            <div className="mt-3 grid gap-3">
              {(["ai-basics", "python-ai", "automation"] as Goal[]).map(
                (item) => {
                  const info = roadmapMap[item];
                  const isSelected = goal === item && info.available;

                  return (
                    <button
                      type="button"
                      key={item}
                      disabled={!info.available}
                      onClick={() => {
                        if (!info.available) return;
                        setGoal(item);
                        setSubmitted(false);
                      }}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        !info.available
                          ? "cursor-not-allowed border-slate-800/70 bg-slate-950/40 text-slate-500 opacity-70"
                          : isSelected
                          ? "border-indigo-500 bg-indigo-600/20 text-white"
                          : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <span>{info.title}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs ${
                          info.available
                            ? "bg-indigo-500/20 text-indigo-300"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {info.available ? "Faol" : "Keyingi bosqich"}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Shaxsiy tavsiyani ko‘rish va saqlash
          </button>
        </form>

        {submitted && (
          <div className="mt-8 rounded-2xl border border-indigo-500/40 bg-indigo-950/30 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Tavsiya etilgan yo‘l xaritasi (saqlangan)
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              {recommended.title}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              <strong>Daraja:</strong> {levelLabel[level]}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              <strong>Yo‘nalish maqsadi:</strong> {recommended.focus}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              <strong>Darajaga mos yondashuv:</strong> {currentGuidance.summary}
            </p>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-indigo-200">
              <strong>Birinchi qadam:</strong> {currentGuidance.firstStep}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              <strong>Tavsiya:</strong> {currentGuidance.tip}
            </p>
            <div className="mt-6">
              <Link
                href={`/roadmap?goal=${activeGoalKey}&level=${level}`}
                className="inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                O‘quv yo‘l xaritasini ochish →
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}