"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

type GoalKey = "ai-basics" | "python-ai" | "automation";
type LevelKey = "beginner" | "basics" | "builder";

type ModuleItem = {
  step: string;
  name: string;
  task: string;
  tutorTip: string;
  samplePrompt: string;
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
        task: "AI model imkoniyatlari va cheklovlarini amalda solishtiring.",
        tutorTip:
          "AI javobini tayyor haqiqat emas, balki tez tayyorlanadigan qoralama deb ko‘ring va faktlarni tekshiring.",
        samplePrompt:
          "Menga sun'iy intellektning 3 ta kuchli tomoni va 3 ta cheklovini oddiy kundalik misollar bilan tushuntirib ber. Har birini 2 gapdan oshirma.",
      },
      {
        step: "2-modul",
        name: "Aniq va natijador prompt yozish",
        task: "Rol, kontekst va format berib 5 ta amaliy prompt tayyorlang.",
        tutorTip:
          "Promptda kim bo‘lib javob berishini (rol), vaziyatni (kontekst) va javob ko‘rinishini (jadval, ro‘yxat, qisqa matn) aniq ayting.",
        samplePrompt:
          "Sen o‘quv metodisti bo‘lib ishlagin. Men o‘rganish jadvali tuzmoqchiman. 1 haftalik sodda o‘quv rejasini jadval ko‘rinishida yozib ber.",
      },
      {
        step: "3-modul",
        name: "Tahlil, xulosa va ish oqimlari",
        task: "Katta matn yoki jadvalni qisqartirish va reja tuzish mashqini bajaring.",
        tutorTip:
          "Katta ma'lumotni biryo‘la tashlash o‘rniga avval asosiy g‘oyalarni ajratib oling, keyin harakat rejasiga aylantiring.",
        samplePrompt:
          "Quyidagi matndan 5 ta eng muhim fikrni ajratib ol va ularga asoslanib bugun bajarish mumkin bo‘lgan 3 ta aniq qadam yoz: [matnni shu yerga qo‘ying]",
      },
      {
        step: "4-modul",
        name: "Yakuniy amaliy mini-loyiha",
        task: "O‘z kundalik yoki o‘quv ishingiz uchun tayyor AI ish oqimi yarating.",
        tutorTip:
          "Bir marta ishlaydigan prompt emas, balki har hafta qayta ishlata oladigan tayyor shablon yarating.",
        samplePrompt:
          "Mening haftalik vazifalarimni tartiblash uchun yordamchi bo‘l. Men senga vazifalar ro‘yxatini yuboraman, sen ularni muhimlik bo‘yicha 3 guruhga bo‘lib, bugungi 1-navbatdagi ishni ko‘rsat.",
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
        tutorTip:
          "Avval kichik funksiyalar yozib, ularni alohida sinab ko‘ring — keyin ularni bitta dasturga birlashtiring.",
        samplePrompt:
          "Menga Python’da foydalanuvchi ismini va darajasini qabul qilib, unga mos salomlashuv qaytaradigan sodda funksiya yozib ber va har bir qatorini izohla.",
      },
      {
        step: "2-modul",
        name: "Ma’lumotlar va fayllar bilan ishlash",
        task: "Matn va JSON ma’lumotlarni o‘qish hamda qayta ishlash skripti yozing.",
        tutorTip:
          "Fayl o‘qish va yozishda xatolar yuz bermasligi uchun UTF-8 kodlash va sodda strukturalardan boshlang.",
        samplePrompt:
          "Python’da oddiy JSON ro‘yxatni o‘qib, ichidagi elementlarni ekranga chiqaradigan va yangi yozuv qo‘shadigan qisqa namuna kod yoz.",
      },
      {
        step: "3-modul",
        name: "AI API’ga ulanish",
        task: "Kod ichidan matn yuborib, javobni ekranga chiqaradigan dastur tuzing.",
        tutorTip:
          "API kalitni kod ichida qoldirmang, muhit o‘zgaruvchisi (env) orqali o‘qing va javob kelmasa xatoni chiroyli ushlang.",
        samplePrompt:
          "Python’da foydalanuvchidan savol olib, uni AI modelga yuboradigan va qisqa javobni terminalga chiqaradigan minimal skript tuzilmasini tushuntir.",
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        task: "Savol-javob yoki matn tahlil qiluvchi kichik veb/konsol ilova yarating.",
        tutorTip:
          "Avval eng sodda ishlaydigan versiyani qiling (1 ta input va 1 ta javob), keyin yaxshilashga o‘ting.",
        samplePrompt:
          "Kichik matn tahlil qiluvchi loyiha uchun 4 bosqichli arxitektura va birinchi ishga tushirish rejasini tuzib ber.",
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
        tutorTip:
          "Har bir avtomatlashtirishni «Agar [hodisa] bo‘lsa -> [ma’lumotni ol] -> [AI ishlasin] -> [natijani yubor]» ko‘rinishida yozing.",
        samplePrompt:
          "Yangi so‘rov kelganda uni qabul qilib, qisqa xulosa tayyorlaydigan avtomatlashtirish ssenariysining 4 ta bosqichini yozib ber.",
      },
      {
        step: "2-modul",
        name: "Ma’lumot oqimi va filtrlash",
        task: "Kiruvchi ma’lumotni tozalash va kerakli qismini ajratish qoidasini tuzing.",
        tutorTip:
          "Bo‘sh yoki keraksiz ma'lumotlarni oldindan filtrlash AI token xarajatini ham, xatolarni ham kamaytiradi.",
        samplePrompt:
          "Kiruvchi foydalanuvchi xabarlaridan spam yoki bo‘sh matnlarni ajratib olish uchun qanday filtrlash qoidalarini qo‘yish mumkinligini ayt.",
      },
      {
        step: "3-modul",
        name: "AI bosqichini jarayonga qo‘shish",
        task: "Xabar yoki ma’lumotni avtomatik tasniflash va javob tayyorlashni ulang.",
        tutorTip:
          "AI javobi qat'iy formatda (masalan, kategoriya + qisqa javob) chiqishi uchun aniq ko‘rsatma bering.",
        samplePrompt:
          "Mijoz murojaatini 'Savol', 'Muammo' yoki 'Taklif' turiga ajratib, mos javob qoralamasini chiqaradigan ko‘rsatma (prompt) yozib ber.",
      },
      {
        step: "4-modul",
        name: "Yakuniy mini-loyiha",
        task: "Bir boshdan oxirigacha ishlaydigan oddiy avtomatlashtirish ssenariysini sinang.",
        tutorTip:
          "Avval 1 ta test ma'lumot bilan qo‘lda sinang, keyin avtomatik ishga tushirishga o‘tkazing.",
        samplePrompt:
          "Boshlang‘ich avtomatlashtirish loyihasini sinash uchun 3 ta test holati (oddiy holat, uzun matn, noto‘g‘ri kirish) tayyorlab ber.",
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
  const [openTutorIdx, setOpenTutorIdx] = useState<number | null>(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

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
          const isTutorOpen = openTutorIdx === idx;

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
                    onClick={() => setOpenTutorIdx(isTutorOpen ? null : idx)}
                    className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
                  >
                    {isTutorOpen ? "Mashqni yopish" : "AI Tutor / Mashq"}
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
                <strong>Amaliy vazifa:</strong> {mod.task}
              </p>

              {isTutorOpen && (
                <div className="mt-4 space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm">
                  <p className="text-slate-300">
                    <strong className="text-indigo-300">AI Tutor maslahati:</strong>{" "}
                    {mod.tutorTip}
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