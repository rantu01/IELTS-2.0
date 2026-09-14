import Link from "next/link";
import {
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  Pencil,
  ArrowRight,
  Trophy,
  Flame,
  CheckCircle2,
} from "lucide-react";

const skills = [
  {
    icon: Headphones,
    name: "Listening",
    desc: "40 questions • 30 mins",
    progress: 78,
    band: "7.5",
    accent: "bg-red-100 text-red-600",
    bar: "from-red-500 to-rose-400",
  },
  {
    icon: BookOpen,
    name: "Reading",
    desc: "40 questions • 60 mins",
    progress: 65,
    band: "7.0",
    accent: "bg-rose-100 text-rose-600",
    bar: "from-rose-500 to-pink-400",
  },
  {
    icon: PenLine,
    name: "Writing",
    desc: "2 tasks • 60 mins",
    progress: 52,
    band: "6.5",
    accent: "bg-pink-100 text-pink-600",
    bar: "from-pink-500 to-fuchsia-400",
  },
  {
    icon: Mic,
    name: "Speaking",
    desc: "3 parts • 14 mins",
    progress: 60,
    band: "7.0",
    accent: "bg-orange-100 text-orange-600",
    bar: "from-orange-500 to-amber-400",
  },
];

const activity = [
  { title: "Mock Test 07 — Listening", score: "8.0", date: "Sep 12, 2026", delta: "+0.5" },
  { title: "Reading Practice Set 14", score: "7.5", date: "Sep 10, 2026", delta: "+0.5" },
  { title: "Writing Task 2 — Feedback received", score: "6.5", date: "Sep 08, 2026", delta: "—" },
  { title: "Speaking Cue Card — Q&A Drill", score: "7.0", date: "Sep 05, 2026", delta: "+0.5" },
];

function Ring({ value }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative h-40 w-40">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <circle cx="64" cy="64" r={r} fill="none" stroke="#fee2e2" strokeWidth="12" />
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold text-gray-900">{value}%</span>
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Complete</span>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <main className="flex-1 bg-gradient-to-b from-red-50/70 via-white to-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Student header */}
        <div className="flex flex-col gap-5 rounded-[1.8rem] border border-red-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-lg font-extrabold text-white shadow-md shadow-red-200">
              RS
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-red-500">Logged in as Student</p>
              <h1 className="text-xl font-extrabold text-gray-900 sm:text-2xl">Rahim, keep dominating! 🔥</h1>
              <p className="flex items-center gap-1.5 text-sm text-gray-500">
                <Flame className="h-4 w-4 text-orange-500" /> 12-day streak • 26 sessions completed
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-red-50 px-5 py-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Overall Band Score</p>
              <p className="text-3xl font-extrabold text-gray-900">
                7.0 <span className="text-sm font-semibold text-green-600">Target 7.5</span>
              </p>
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-red-600 shadow-sm transition hover:bg-red-500 hover:text-white">
              <Pencil className="h-3.5 w-3.5" /> Edit
            </button>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Your Practice, Your Progress
            </h2>
            <p className="mt-1 text-sm text-gray-500">Pick a skill and jump straight into timed practice.</p>
          </div>
          <Link href="/mock-tests" className="hidden items-center gap-1.5 text-sm font-bold text-red-500 hover:text-red-600 sm:inline-flex">
            View mock tests <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ icon: Icon, name, desc, progress, band, accent, bar }) => (
            <div
              key={name}
              className="group rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-red-100"
            >
              <div className="flex items-center justify-between">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${accent}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-extrabold text-white">
                  Band {band}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">{name}</h3>
              <p className="text-sm text-gray-500">{desc}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
                <div className={`h-full rounded-full bg-gradient-to-r ${bar}`} style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-1.5 text-xs font-semibold text-gray-400">{progress}% mastered</p>
              <button className="mt-4 w-full rounded-full bg-red-50 py-2.5 text-sm font-bold text-red-600 transition group-hover:bg-red-500 group-hover:text-white">
                Start Practice
              </button>
            </div>
          ))}
        </div>

        {/* Analytics */}
        <h2 className="mt-12 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
          Progress Analytics
        </h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {/* Ring */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
            <Ring value={65} />
            <p className="mt-4 font-bold text-gray-900">Overall Completion</p>
            <p className="mt-1 max-w-[220px] text-sm text-gray-500">
              You&apos;re ahead of 70% of learners in Khulna. Keep going!
            </p>
          </div>

          {/* Bars */}
          <div className="rounded-2xl border border-red-100 bg-white p-7 shadow-sm">
            <h3 className="font-bold text-gray-900">Skill Breakdown</h3>
            <div className="mt-5 space-y-4">
              {skills.map((s) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-gray-700">{s.name}</span>
                    <span className="font-extrabold text-gray-900">{s.progress}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${s.bar}`}
                      style={{ width: `${s.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="rounded-2xl border border-red-100 bg-white p-7 shadow-sm">
            <h3 className="flex items-center gap-2 font-bold text-gray-900">
              <Trophy className="h-4 w-4 text-amber-500" /> Recent Activity
            </h3>
            <ul className="mt-4 space-y-3">
              {activity.map((a) => (
                <li
                  key={a.title}
                  className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 transition hover:bg-red-50"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-gray-800">{a.title}</p>
                    <p className="text-xs text-gray-400">{a.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-gray-900">Band {a.score}</p>
                    <p className="text-[11px] font-bold text-green-600">{a.delta}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
