export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <a href="#features" className="hover:text-white">Yo‘nalishlar</a>
            <a href="#roadmap" className="hover:text-white">Bosqichlar</a>
            <button className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500">
              Boshlash
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
          MVP v0.1 — AI University
        </span>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Learn. Build. Earn. <span className="text-indigo-400">Get Hired.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Noldan o‘rganishdan tekshiriladigan ko‘nikma, amaliy loyihalar portfeli va real kasbiy imkoniyatlargacha olib boruvchi AI ta’lim ekotizimi.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500">
            AI Assessment’dan o‘tish
          </button>
          <button className="rounded-xl border border-slate-700 px-6 py-3.5 text-sm font-semibold text-slate-300 hover:border-slate-500 hover:text-white">
            Dastur bilan tanishish
          </button>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "1. Learn",
              desc: "AI Tutor, individual o‘quv yo‘li va saralangan video darslar orqali noldan o‘rganing.",
            },
            {
              title: "2. Build",
              desc: "Amaliy mashqlar va real muammolarga asoslangan loyihalar qurib ko‘nikma hosil qiling.",
            },
            {
              title: "3. Earn",
              desc: "Tayyorlik darajangizga mos simulyatsion va mijoz topshiriqlarida ishtirok eting.",
            },
            {
              title: "4. Get Hired",
              desc: "Tasdiqlangan ko‘nikmalar va amaliy portfelingiz bilan ish beruvchilarga ko‘rining.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h3 className="text-lg font-semibold text-indigo-400">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}