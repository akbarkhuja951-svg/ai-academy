import Link from "next/link";

export default function Home() {
  const processSteps = [
    {
      step: "01",
      title: "Darajangizni aniqlang",
      desc: "Tajribangiz va maqsadingizga mos yo‘nalish hamda boshlang‘ich qadamni tanlang.",
    },
    {
      step: "02",
      title: "O‘quv materiali va mashqlarni bajaring",
      desc: "Moduldagi tushuntirishlarni o‘qing, tayyor promptlar bilan mashq qiling va tekshiruv savolini yeching.",
    },
    {
      step: "03",
      title: "Loyihangizni yarating",
      desc: "Tanlagan yo‘nalishingiz bo‘yicha shaxsiy yoki o‘quv mini-loyihangizni sinab ko‘ring.",
    },
  ];

  const tracks = [
    {
      name: "AI Asoslari",
      detail: "Prompt muhandisligi, matn tahlili va shaxsiy ish oqimlari",
      href: "/roadmap?goal=ai-basics",
    },
    {
      name: "Python + AI Ilovalar",
      detail: "Kod, JSON/fayllar, AI API va kichik foydali ilovalar",
      href: "/roadmap?goal=python-ai",
    },
    {
      name: "AI Avtomatlashtirish",
      detail: "Triggerlar, filtrlash, ssenariylar va agent mantiqi",
      href: "/roadmap?goal=automation",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />

      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/85 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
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

      <section className="relative z-10 mx-auto max-w-5xl px-6 pt-10 pb-16 sm:pt-12">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-indigo-300">
            Kod yozishni bilmaydiganlar ham boshlashi mumkin
          </span>
          <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1 text-slate-300">
            Bosqichma-bosqich amaliy o‘quv platformasi
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight leading-tight sm:text-5xl">
          Noldan boshlang,{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
            AI yordamida amaliy loyiha yarating
          </span>
        </h1>

        <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Bu yerda o‘quv materiali, tayyor promptlar va tekshiruv savollari
          orqali prompt yozish, Python’da AI ulash yoki avtomatlashtirish
          bo‘yicha o‘z darajangizga mos amaliy mashqlar bajarasiz.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3.5">
          <Link
            href="/assessment"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            Darajani aniqlash va boshlash →
          </Link>
          <Link
            href="/roadmap"
            className="rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-500/50 hover:bg-slate-900"
          >
            Yo‘l xaritasini ko‘rish
          </Link>
        </div>

        {/* Sahifa bo'limlariga tez o'tish menyusi */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-y border-slate-800/80 py-3 text-xs text-slate-400">
          <span className="mr-1 font-medium text-slate-500">Bo‘limlar:</span>
          <a
            href="#jarayon"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            3 qadamli jarayon
          </a>
          <a
            href="#namuna"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Dars namunasi
          </a>
          <a
            href="#loyihalar"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Loyiha namunalari
          </a>
          <a
            href="#yonalishlar"
            className="rounded-md bg-slate-900/80 px-2.5 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            3 ta yo‘nalish
          </a>
        </div>

        {/* 1. O'rganish jarayoni — 3 qadam */}
        <div id="jarayon" className="mt-8 scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-300">
              O‘rganish jarayoni — 3 qadam
            </h2>
            <span className="text-xs text-slate-400">
              Darajangizni aniqlang → o‘quv materiali va mashqlarni bajaring → loyihangizni yarating
            </span>
          </div>

          <div className="mt-3 grid gap-4 md:grid-cols-3">
            {processSteps.map((item, index) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 transition hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-300">
                    {item.step}-qadam
                  </span>
                  {index < processSteps.length - 1 && (
                    <span className="hidden text-xs text-slate-500 md:inline">
                      →
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Dars namunasi + Mumkin bo'lgan loyiha namunalari */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <div
            id="namuna"
            className="scroll-mt-20 rounded-2xl border border-indigo-500/30 bg-slate-900/75 p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                Dars namunasi • AI Asoslari (2-modul)
              </span>
              <span className="text-xs text-slate-400">2 daqiqalik mashq</span>
            </div>

            <h2 className="mt-3 text-lg font-bold text-white">
              Aniq prompt qanday tuziladi?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Oddiy «Menga o‘qish rejasini tuzib ber» degan so‘rov o‘rniga{" "}
              <strong className="text-white">rol</strong>,{" "}
              <strong className="text-white">muddat</strong> va{" "}
              <strong className="text-white">format</strong>ni aytsangiz, AI
              darhol tartibli jadval beradi.
            </p>

            <div className="mt-3.5 rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Sinash uchun tayyor prompt:
              </p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-indigo-200">
                «Sen o‘quv metodisti bo‘lib ishlagin. Men o‘rganish jadvali
                tuzmoqchiman. 1 haftalik sodda o‘quv rejasini har kuni 45
                daqiqaga mo‘ljallab, jadval ko‘rinishida yozib ber.»
              </p>
            </div>

            <div className="mt-3.5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3 text-xs text-slate-300">
              <strong className="text-emerald-300">Tekshiruv savoli:</strong>{" "}
              Javobni aniqroq qilish uchun promptda nimani ko‘rsatish foydali? —{" "}
              <span className="text-white">
                Rol, vaziyat/chegaralar va kerakli javob formatini.
              </span>
            </div>

            <div className="mt-4">
              <Link
                href="/roadmap?goal=ai-basics"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600/90 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                2-modul va boshqa darslarni ko‘rish →
              </Link>
            </div>
          </div>

          <div
            id="loyihalar"
            className="flex scroll-mt-20 flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 lg:col-span-5"
          >
            <div>
              <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                Mashq va amaliyot yo‘nalishlari
              </span>
              <h2 className="mt-3 text-lg font-bold text-white">
                Mumkin bo‘lgan loyiha namunalari
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Modullardagi mashqlar asosida o‘zingiz sinab ko‘rishingiz
                mumkin bo‘lgan kichik amaliy g‘oyalar:
              </p>

              <ul className="mt-3.5 space-y-2 text-xs text-slate-300 sm:text-sm">
                <li>
                  • <strong className="text-white">Ish oqimi namunasi:</strong>{" "}
                  matnni asosiy fikrlarga ajratish va vazifalarni tartiblash
                  prompt shabloni
                </li>
                <li>
                  • <strong className="text-white">Python mashq namunasi:</strong>{" "}
                  JSON faylni o‘qish/saqlash yoki qisqa xulosa chiqaruvchi
                  kichik skript
                </li>
                <li>
                  •{" "}
                  <strong className="text-white">
                    Avtomatlashtirish namunasi:
                  </strong>{" "}
                  kiruvchi xabarlarni filtrlash va toifaga ajratish ssenariysi
                </li>
              </ul>
            </div>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <p className="text-xs text-slate-400">
                Kimlar uchun:{" "}
                <span className="text-slate-200">
                  Kod yozishni bilmaydiganlar ham boshlashi mumkin, dasturchi
                  yoki mutaxassislar esa kod va avtomatlashtirish mashqlariga
                  o‘tadi.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Yo'nalishlar qisqa ko'rinishi */}
        <div id="yonalishlar" className="mt-6 scroll-mt-20 grid gap-3 sm:grid-cols-3">
          {tracks.map((track) => (
            <Link
              key={track.name}
              href={track.href}
              className="rounded-xl border border-slate-800/90 bg-slate-900/50 px-4 py-3.5 transition hover:border-indigo-500/40 hover:bg-slate-900/80"
            >
              <p className="text-sm font-bold text-white">{track.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {track.detail}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}