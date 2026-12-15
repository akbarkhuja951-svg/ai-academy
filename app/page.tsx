import Link from "next/link";

export default function Home() {
  const steps = [
    {
      title: "1. Learn",
      desc: "AI Tutor, individual o‘quv yo‘li va saralangan video darslar",
    },
    {
      title: "2. Build",
      desc: "Amaliy mashqlar va real muammolarga asoslangan loyihalar quri",
    },
    {
      title: "3. Earn",
      desc: "Tayyorlik darajangizga mos simulyatsion va mijoz topshiriqlar",
    },
    {
      title: "4. Get Hired",
      desc: "Tasdiqlangan ko‘nikmalar va amaliy portfelingiz bilan ish ber",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AI <span className="text-indigo-400">Academy</span>
          </Link>
          <Link
            href="/assessment"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Assessment
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          AI ko‘nikmalarini o‘rganing va amaliyotda qo‘llang
        </h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          Darajangizni aniqlang, mos yo‘nalishni tanlang va bosqichma-bosqich o‘qing.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/assessment"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Boshlash
          </Link>
          <Link
            href="/assessment"
            className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500"
          >
            AI Assessment’dan o‘tish
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {steps.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h2 className="text-lg font-semibold text-indigo-400">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}