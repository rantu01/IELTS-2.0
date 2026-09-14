import Link from "next/link";
import {
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  ArrowRight,
  PlayCircle,
  ClipboardCheck,
  MessageSquareText,
  Clock,
  Users,
  Star,
  Trophy,
  BadgeCheck,
  Sparkles,
  MapPin,
} from "lucide-react";
import SkillCard from "../components/SkillCard";

const features = [
  {
    icon: Headphones,
    title: "Listening",
    description:
      "Sharpen your ears with real audio sets, varied accents and timed section practice.",
    accent: "bg-red-100 text-red-600",
  },
  {
    icon: BookOpen,
    title: "Reading",
    description:
      "Master skimming, scanning and T/F/NG strategies with academic & GT passages.",
    accent: "bg-rose-100 text-rose-600",
  },
  {
    icon: PenLine,
    title: "Writing",
    description:
      "Task 1 + Task 2 prompts, model answers and band-9 structure guidance.",
    accent: "bg-pink-100 text-pink-600",
  },
  {
    icon: Mic,
    title: "Speaking",
    description:
      "Cue-card drills, Part 1–3 mock interviews and fluency-building feedback.",
    accent: "bg-orange-100 text-orange-600",
  },
];

const whyChoose = [
  {
    icon: ClipboardCheck,
    title: "Real Exam Format",
    description:
      "Every mock mirrors the real IELTS timing, sections and difficulty — no surprises on test day.",
  },
  {
    icon: MessageSquareText,
    title: "Detailed Feedback",
    description:
      "Band-wise breakdowns for Writing & Speaking with clear tips to push to your next band.",
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description:
      "100% online access. Practice anytime from Khulna or anywhere — at your own pace.",
  },
  {
    icon: Users,
    title: "Supportive Community",
    description:
      "Learn with fellow aspirants, mentors and success stories from Dominator's Khulna.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-red-50 via-white to-white">
        <div className="dot-grid pointer-events-none absolute left-0 top-10 h-40 w-40 opacity-60" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gradient-to-br from-red-100 to-pink-100 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gradient-to-tr from-rose-100 to-red-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-12 sm:px-6 md:pt-20 lg:grid-cols-2 lg:items-center lg:px-8">
          {/* Left copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-600 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" /> idp IELTS • Khulna&apos;s Trusted Prep
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.4rem]">
              Master IELTS with{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">
                Dominator&apos;s Khulna
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-500 sm:text-lg">
              10 full-length mock tests, 4-skill practice modules and expert
              feedback — everything you need to hit Band 7+ from the heart of
              Khulna, fully online.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/practice"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-600"
              >
                <PlayCircle className="h-5 w-5" /> Start Practicing
              </Link>
              <Link
                href="/mock-tests"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-red-200 bg-white px-7 py-3.5 text-sm font-bold text-red-600 transition hover:border-red-500 hover:bg-red-50"
              >
                Take a Mock Test <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {["AR", "SN", "TJ", "MK"].map((n) => (
                  <span
                    key={n}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-red-400 to-rose-600 text-[11px] font-bold text-white"
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="text-sm">
                <span className="flex items-center gap-1 font-bold text-gray-900">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 4.9/5
                </span>
                <span className="text-gray-500">Loved by 2,000+ Khulna students</span>
              </div>
            </div>
          </div>

          {/* Right illustration */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-red-500 via-rose-500 to-pink-500 p-1 shadow-2xl shadow-red-200">
              <div className="relative overflow-hidden rounded-[1.9rem] bg-gradient-to-b from-[#fff5f5] to-[#ffe4e6] p-8">
                {/* scenic sun + skyline */}
                <div className="pointer-events-none absolute right-8 top-8 h-20 w-20 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 blur-[1px]" />
                <div className="dot-grid pointer-events-none absolute left-6 top-6 h-24 w-32 opacity-70" />
                <p className="relative text-xs font-bold uppercase tracking-[0.25em] text-red-400">
                  Dream • Prepare • Achieve
                </p>
                <h3 className="relative mt-2 max-w-xs text-2xl font-extrabold leading-snug text-gray-900">
                  Scenic Khulna to global classrooms
                </h3>
                {/* skyline silhouette */}
                <svg viewBox="0 0 400 90" className="relative mt-6 w-full text-red-900/80" fill="currentColor">
                  <path d="M0 90 V62 h18 V48 h10 V62 h12 V38 h8 v-8 h6 v8 h10 v24 h14 V52 h12 V62 h16 V30 h6 V22 h4 v8 h6 v32 h10 V55 h14 v7 h12 V44 h10 v18 h12 V60 h14 V50 h10 v10 h12 V62 h14 V48 h8 v14 h16 V90 Z" opacity="0.18" />
                  <path d="M0 90 V72 h400 V90 Z" opacity="0.12" />
                </svg>
                <div className="relative -mt-2 flex items-center gap-2 text-xs font-semibold text-red-900/60">
                  <MapPin className="h-4 w-4" /> Rupsha River • Khulna Landmark Skyline
                </div>

                {/* floating score cards */}
                <div className="relative mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                      <Trophy className="h-3.5 w-3.5 text-amber-500" /> Overall Band
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-gray-900">
                      7.5 <span className="text-sm font-semibold text-green-600">▲ +0.5</span>
                    </p>
                  </div>
                  <div className="rounded-2xl bg-gray-900 p-4 text-white shadow-lg">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-gray-300">
                      <BadgeCheck className="h-3.5 w-3.5 text-green-400" /> Mock 07 Done
                    </p>
                    <p className="mt-1 text-sm font-semibold">Listening 8.0 • Reading 7.5</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-red-400 to-pink-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* floating badge */}
            <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-red-100 sm:-left-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-600">
                <BadgeCheck className="h-5 w-5" />
              </span>
              <div className="text-xs">
                <p className="font-extrabold text-gray-900">Real Exam Format</p>
                <p className="text-gray-500">2h 45m • 4 Skills</p>
              </div>
            </div>
          </div>
        </div>

        {/* curved wave into next section */}
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="wave-divider text-white">
          <path d="M0 64 C240 16 480 16 720 48 C960 80 1200 80 1440 32 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">Four Skills • One Goal</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to dominate IELTS
            </h2>
            <p className="mt-3 text-gray-500">
              Targeted practice for each module with strategies that actually move your band score.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <SkillCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ STATS BAR ============ */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-red-600 via-red-500 to-rose-500 px-8 py-10 shadow-xl shadow-red-200">
          <div className="grid grid-cols-2 gap-8 text-center text-white lg:grid-cols-4">
            {[
              ["10", "Mock Tests"],
              ["4", "Skills Covered"],
              ["100%", "Online Access"],
              ["7+", "Your Success"],
            ].map(([big, small]) => (
              <div key={small}>
                <p className="text-4xl font-extrabold tracking-tight">{big}</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-red-100">{small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-red-50/60 to-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">Why Choose Us</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Built for Khulna&apos;s IELTS dreamers
              </h2>
              <p className="mt-4 leading-relaxed text-gray-500">
                We combine the real IDP exam experience with personal mentorship —
                so you walk in confident and walk out with your dream band.
              </p>
              <Link
                href="/about-us"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
              >
                Our Story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {whyChoose.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-lg hover:shadow-red-100"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-500 text-white shadow-md shadow-red-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-500">{description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA banner */}
          <div className="relative mt-14 overflow-hidden rounded-[2rem] bg-gray-950 px-8 py-12 text-center">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-red-600/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-pink-600/20 blur-3xl" />
            <h3 className="relative text-2xl font-extrabold text-white sm:text-3xl">
              Ready to achieve Band 7+? <span className="text-red-400">Start today.</span>
            </h3>
            <p className="relative mx-auto mt-3 max-w-xl text-sm text-gray-400">
              Join hundreds of Khulna students already practicing with Dominator&apos;s mock tests.
            </p>
            <div className="relative mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/mock-tests"
                className="rounded-full bg-red-500 px-7 py-3 text-sm font-bold text-white transition hover:bg-red-600"
              >
                Browse 10 Mock Tests
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-white/20 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
