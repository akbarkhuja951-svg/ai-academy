"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

type GoalKey = "ai-basics" | "python-ai" | "automation";
type LevelKey = "beginner" | "basics" | "builder";

const STORAGE_KEY = "ai_academy_assessment_v1";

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
    modules: { step: string; name: string; task: string }[];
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
        task: "AI model imkoniyatlari va cheklovlarini amalda solishtiring.",
      },
      {
        step: "2-modul",
        name: "Aniq va natijador prompt yozish",
        task: "Rol, kontekst va format berib 5 ta amaliy prompt tayyorlang.",
      },
      {
        step: "3-modul",
        name: "Tahlil, xulosa va ish oqimlari",
        task: "Katta matn yoki jadvalni qisqartirish va reja tuzish mashqini bajaring.",
      },
      {
        step: "4-modul",
        name: "Yakuniy amaliy mini-loyiha",
        task: "O‘z kundalik yoki o‘quv ishingiz uchun tayyor AI ish oqimi yarating.",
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
        task: "O‘zgaruvchilar, ro‘yxatlar, shartlar va funksiyalar bilan mashq qiling.",
      },
      {
        step: "2-modul",
        name: "Ma’lumotlar va fayllar bilan ishlash",
        task: "Matn va JSON ma’lumotlarni o‘qish hamda qayta ishlash skripti yozing.",
      },
      {
        step: "3-modul",
        name: "AI API’ga ulanish",
        task: "Kod ichidan matn yuborib, javobni ekranga chiqaradigan dastur tuzing.",
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        task: "Savol-javob yoki matn tahlil qiluvchi kichik veb/konsol ilova yarating.",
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
        task: "Qaysi jarayon qachon va qanday ishga tushishini sxema qilib chizing.",
      },
      {
        step: "2-modul",
        name: "Ma’lumot oqimi va filtrlash",
        task: "Kiruvchi ma’lumotni tozalash va kerakli qismini ajratish qoidasini tuzing.",
      },
      {
        step: "3-modul",
        name: "AI bosqichini jarayonga qo‘shish",
        task: "Xabar yoki ma’lumotni avtomatik tasniflash va javob tayyorlashni ulang.",
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        task: "Bir boshdan oxirigacha ishlaydigan oddiy avtomatlashtirish ssenariysini sinang.",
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
  const searchParams = useSearchParams();
  const rawGoal = searchParams.get("goal");
  const rawLevel = searchParams.get("level");

  const [goal, setGoal] = useState<GoalKey>(
    isGoalKey(rawGoal) ? rawGoal : "ai-basics"
  );
  const [level, setLevel] = useState<LevelKey>(
    isLevelKey(rawLevel) ? rawLevel : "beginner"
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

  return (
    <section className="mx-auto max-w-4xl px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          O‘quv yo‘l xaritasi (MVP)
        </span>
        <Link
          href="/assessment"
          className="text-sm text-indigo-300 transition hover:text-indigo-200"
        >
          ← Darajani qayta aniqlash
        </Link>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {current.title}
      </h1>
      <p className="mt-3 leading-relaxed text-slate-400">{current.subtitle}</p>

      <div className="mt-5 inline-block rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs text-slate-300">
        Tanlangan daraja:{" "}
        <span className="font-semibold text-white">{levelLabels[level]}</span>
      </div>

      <div className="mt-8 grid gap-4">
        {current.modules.map((mod) => (
          <div
            key={mod.step}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {mod.step}
            </span>
            <h2 className="mt-1 text-xl font-bold text-white">{mod.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              <strong>Amaliy vazifa:</strong> {mod.task}
            </p>
          </div>
        ))}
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