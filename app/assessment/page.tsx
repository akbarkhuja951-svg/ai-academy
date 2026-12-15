"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Level = "beginner" | "basics" | "builder";
type Goal = "ai-basics" | "python-ai" | "automation";

const STORAGE_KEY = "ai_academy_assessment_v1";
const MVP_ACTIVE_GOAL: Goal = "ai-basics";

type LevelGuidance = {
  label: string;
  summary: string;
  firstStep: string;
  tip: string;
};

const levelGuidanceMap: Record<Level, LevelGuidance> = {
  beginner: {
    label: "Noldan boshlayman (tajribam yo‘q)",
    summary:
      "AI’ni oddiy tilde tushunish, xavfsiz sinab ko‘rish va kundalik kichik vazifalarda yordamchi sifatida ishlatish.",
    firstStep:
      "1-modul (Noldan): AI nima qila oladi va nima qila olmaydi — oddiy kundalik savol-javob bilan 3 ta misolni solishtiring.",
    tip: "Avval mukammal prompt izlamang: oddiy gap yozing va javobni qanday aniqlashtirish mumkinligini ko‘ring.",
  },
  basics: {
    label: "Boshlang‘ich tushuncham bor",
    summary:
      "Tartibsiz tajribani tizimlashtirish, promptga aniq rol/kontekst/format berish va javob sifatini oshirish.",
    firstStep:
      "1–2-modul (Asosiy): Oldingi AI javoblaringizdagi eng ko‘p uchragan kamchilikni toping va unga aniq shart qo‘shib qayta yozing.",
    tip: "Har safar natija o‘rtacha chiqsa, sababini modeldan emas, avval savoldagi noaniqlikdan qidiring.",
  },
  builder: {
    label: "Ozroq kod / vositalar bilan ishlaganman",
    summary:
      "Tezroq amaliy natijaga o‘tish, ko‘p bosqichli ish oqimlarini (workflow) yig‘ish va takrorlanuvchi vazifalarni standartlashtirish.",
    firstStep:
      "1–3-modul (Amaliy tezlashtirilgan): Bitta takrorlanuvchi vazifa uchun 2 bosqichli prompt zanjiri (tahlil -> tayyor natija) tuzing.",
    tip: "Bir martalik natijada to‘xtab qolmay, uni boshqa kirish ma’lumotlari bilan ham barqaror ishlaydigan shablonga aylantiring.",
  },
};

export default function AssessmentPage() {
  const [level, setLevel] = useState<Level>("beginner");
  const [goal, setGoal] = useState<Goal>(MVP_ACTIVE_GOAL);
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
        "Python asoslari, API’lar va sun’iy intellekt bilan ishlaydigan kichik loyihalar.",
      available: false,
    },
    automation: {
      title: "AI Avtomatlashtirish va Agentlar",
      focus:
        "Jarayonlarni avtomatlashtirish, ma’lumot oqimlari va amaliy bot/workflow loyihalari.",
      available: false,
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

      setGoal(MVP_ACTIVE_GOAL);

      if (parsed.submitted) {
        setSubmitted(true);
      }
    } catch {
      // localStorage o'qishda xato bo'lsa jim o'tkazib yuboramiz
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const activeGoal: Goal = MVP_ACTIVE_GOAL;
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

  const recommended = roadmapMap[MVP_ACTIVE_GOAL];
  const currentLevelGuidance = levelGuidanceMap[level];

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
          Tanlagan darajangizga qarab boshlang‘ich yondashuv va birinchi qadam moslashtiriladi. Natija brauzerda saqlanadi.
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
                  {levelGuidanceMap[item].label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-base font-semibold text-white">
              2. MVP yo‘nalishi (hozircha faol)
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
                        {info.available ? "MVP faol" : "Keyingi bosqich"}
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
              <strong>Daraja:</strong> {currentLevelGuidance.label}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              <strong>Darajaga mos yondashuv:</strong>{" "}
              {currentLevelGuidance.summary}
            </p>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-indigo-200">
              <strong>Birinchi qadam:</strong> {currentLevelGuidance.firstStep}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              <strong>Tavsiya:</strong> {currentLevelGuidance.tip}
            </p>
            <div className="mt-6">
              <Link
                href={`/roadmap?goal=${MVP_ACTIVE_GOAL}&level=${level}`}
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