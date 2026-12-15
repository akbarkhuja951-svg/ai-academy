import Link from "next/link";

export default function Home() {
  const steps = [
    {
      badge: "01",
      title: "1. Learn",
      desc: "AI Tutor, individual o‘quv yo‘li va saralangan video darslar orqali mustahkam nazariy asos oling.",
    },
    {
      badge: "02",
      title: "2. Build",
      desc: "Amaliy mashqlar va real muammolarga asoslangan loyihalar qurib, tajriba to‘plang.",
    },
    {
      badge: "03",
      title: "3. Earn",
      desc: "Tayyorlik darajangizga mos simulyatsion va amaliy topshiriqlar bilan natija ko‘rsating.",
    },
    {
      badge: "04",
      title: "4. Get Hired",
      desc: "Tasdiqlangan ko‘nikmalar va amaliy portfelingiz bilan ish beruvchilar oldida ajralib turing.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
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
              className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-500"
            >
              Assessment
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
          AI Academy MVP • Bosqichma-bosqich o‘quv platformasi
        </span>

        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          AI ko‘nikmalarini o‘rganing va{" "}
          <span className="text-indigo-400">amaliyotda qo‘llang</span>
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
          Darajangizni aniqlang, o‘zingizga mos yo‘nalishni tanlang va
          bosqichma-bosqich o‘quv yo‘l xaritasi bo‘yicha amaliy loyihalar
          qurib boring.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/assessment"
            className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
          >
            Boshlash
          </Link>
          <Link
            href="/assessment"
            className="rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            AI Assessment’dan o‘tish
          </Link>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {steps.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-indigo-500/40 hover:bg-slate-900/80"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-indigo-400">
                  {item.title}
                </h2>
                <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-300">
                  {item.badge}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}