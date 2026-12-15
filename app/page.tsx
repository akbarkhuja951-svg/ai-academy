import Link from "next/link";

export default function Home() {
  const pillars = [
    {
      badge: "01",
      tag: "Nazariya emas, tizim",
      title: "1. O‘rganish",
      desc: "Chalkash terminlarsiz, aniq darslar va o‘z darajangizga mos yo‘l xaritasi bilan tezda asosni ushlab oling.",
    },
    {
      badge: "02",
      tag: "Qo‘l bilan sinash",
      title: "2. Yaratish",
      desc: "Tayyor promptlar, amaliy topshiriqlar va mini-ssenariylar orqali g‘oyani real natijaga aylantiring.",
    },
    {
      badge: "03",
      tag: "Darhol tekshiruv",
      title: "3. Sinash",
      desc: "Har modul yakunida qisqa tekshiruv savollari bilan nimani tushunganingizni o‘zingiz sinab ko‘ring.",
    },
    {
      badge: "04",
      tag: "Doimiy o‘sish",
      title: "4. Natija",
      desc: "Kunlik va ish jarayonlaringizni tezlashtiradigan tayyor ish oqimlari va mustahkam odatga ega bo‘ling.",
    },
  ];

  const tracks = [
    {
      name: "AI Asoslari",
      detail: "Prompt muhandisligi, tahlil va kundalik ish oqimlari",
    },
    {
      name: "Python + AI Ilovalar",
      detail: "Kod, JSON/fayllar, API va kichik aqlli dasturlar",
    },
    {
      name: "AI Avtomatlashtirish",
      detail: "Triggerlar, filtrlash, ssenariylar va agent mantiqi",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Yumshoq fon yorug'ligi */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />

      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/85 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-xl font-extrabold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link
              href="/roadmap"
              className="text-slate-300 transition hover:text-white"
            >
              Yo‘l xaritasi
            </Link>
            <Link
              href="/assessment"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-500"
            >
              Darajani aniqlash
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-5xl px-6 pt-16 pb-20 sm:pt-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          Sun’iy intellektni quruq gap bilan emas, amaliyot bilan o‘rganing
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight leading-[1.12] sm:text-6xl">
          AI’ni shunchaki ko‘rmang —{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
            uni o‘z foydangizga ishlating
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Noldan boshlaysizmi yoki kod va avtomatlashtirishga o‘tmoqchimisiz?
          Qisqa diagnostikadan o‘ting, shaxsiy yo‘l xaritangizni oling va har
          bir modulni amaliy mashq bilan mustahkamlang.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            href="/assessment"
            className="rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:-translate-y-0.5 hover:bg-indigo-500"
          >
            Darajani aniqlash va boshlash →
          </Link>
          <Link
            href="/roadmap"
            className="rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-indigo-500/50 hover:bg-slate-900"
          >
            Yo‘l xaritasini ko‘rish
          </Link>
        </div>

        {/* Uchala yo'nalish qisqa ko'rinishi */}
        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {tracks.map((track) => (
            <div
              key={track.name}
              className="rounded-xl border border-slate-800/90 bg-slate-900/60 px-4 py-3.5"
            >
              <p className="text-sm font-bold text-white">{track.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {track.detail}
              </p>
            </div>
          ))}
        </div>

        {/* 4 bosqichli ishlash tizimi */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-slate-900/90"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-indigo-300/80">
                  {item.tag}
                </span>
                <span className="rounded-md border border-slate-700/80 bg-slate-800/90 px-2.5 py-1 text-xs font-semibold text-slate-300">
                  {item.badge}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-white group-hover:text-indigo-300 transition">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}