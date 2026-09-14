import Link from "next/link";
import {
  GraduationCap,
  Target,
  Eye,
  HeartHandshake,
  Users,
  BadgeCheck,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To make world-class IELTS preparation accessible to every student in Khulna — affordable, online, and results-driven.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "A future where Khulna's students confidently study, work and settle abroad with the band scores they deserve.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    desc: "Quality first, always with Integrity, a Student-First mindset and Continuous Improvement in every mock and lesson.",
    tags: ["Quality", "Integrity", "Student First", "Continuous Improvement"],
  },
  {
    icon: Users,
    title: "Our Students",
    desc: "2,000+ learners, 300+ Band 7+ achievers — from first attempt nerves to visa-ready confidence.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-red-50 via-pink-50/50 to-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-red-100 blur-3xl" />
        <div className="dot-grid pointer-events-none absolute left-8 top-12 h-32 w-40 opacity-60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-600 shadow-sm ring-1 ring-red-100">
              <GraduationCap className="h-4 w-4" /> About Dominator&apos;s Khulna
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
              Empowering Students,{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">
                Building Brighter Futures
              </span>
            </h1>
            <p className="mt-4 max-w-lg leading-relaxed text-gray-500">
              Born in Khulna, built for dreamers. We pair the official IDP exam
              experience with local mentorship — so your journey from Rupsha to
              the world feels guided at every step.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/mock-tests"
                className="inline-flex items-center gap-2 rounded-full bg-red-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-600"
              >
                Try a Mock Test <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/practice"
                className="rounded-full border-2 border-red-200 bg-white px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
              >
                Start Practicing
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-5 text-sm">
              {[
                ["2,000+", "Learners"],
                ["300+", "Band 7+"],
                ["10", "Mock Tests"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="text-2xl font-extrabold text-gray-900">{n}</p>
                  <p className="font-semibold uppercase tracking-wider text-gray-400 text-xs">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Brand + landmark graphic */}
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-red-100 bg-white p-8 shadow-xl shadow-red-100">
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500 text-white shadow-md shadow-red-200">
                  <GraduationCap className="h-8 w-8" />
                </span>
                <div className="leading-tight">
                  <p className="text-2xl font-extrabold text-gray-900">
                    idp <span className="font-semibold text-gray-500">IELTS</span>
                  </p>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-500">
                    Dominator&apos;s Khulna
                  </p>
                </div>
              </div>
              {/* landmark skyline */}
              <div className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-b from-red-500 via-rose-500 to-pink-500 p-px">
                <div className="rounded-2xl bg-gradient-to-b from-[#fff1f2] to-[#ffe4e6] p-6">
                  <svg viewBox="0 0 400 110" className="w-full text-red-900" fill="currentColor">
                    <circle cx="320" cy="28" r="18" opacity="0.25" />
                    <path d="M0 110 V70 h20 V52 h12 v18 h14 V44 h10 v-10 h8 v10 h12 v26 h14 V58 h14 v12 h16 V36 h8 V26 h6 v10 h8 v34 h12 V60 h16 v10 h14 V48 h12 v22 h14 V66 h14 V54 h12 v12 h14 V68 h14 V52 h10 v16 h18 V110 Z" opacity="0.3" />
                    <path d="M0 110 V92 q50 -10 100 0 t100 0 t100 0 t100 0 V110 Z" opacity="0.2" />
                  </svg>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-red-900/60">
                    <MapPin className="h-3.5 w-3.5" /> Khulna landmark • Rupsha Bridge skyline
                  </p>
                  <p className="mt-2 text-sm italic leading-relaxed text-gray-600">
                    “Dream, Prepare, Achieve — from Khulna to the world.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="wave-divider text-white">
          <path d="M0 64 C240 16 480 16 720 48 C960 80 1200 80 1440 32 V80 H0 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Pillars */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">What Drives Us</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Our core pillars
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, desc, tags }) => (
              <div
                key={title}
                className="rounded-2xl border border-red-100 bg-gradient-to-b from-white to-red-50/50 p-7 shadow-sm transition hover:shadow-lg hover:shadow-red-100"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-500 text-white shadow-md shadow-red-200">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{desc}</p>
                {tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-red-600 ring-1 ring-red-200"
                      >
                        <BadgeCheck className="h-3.5 w-3.5" /> {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get in touch */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-red-600 via-red-500 to-rose-500 px-8 py-12 text-center shadow-xl shadow-red-200">
          <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
          <h2 className="relative text-3xl font-extrabold text-white">Get in Touch</h2>
          <p className="relative mx-auto mt-2 max-w-xl text-sm text-red-100">
            Questions about mocks, bands or batches? Our Khulna support team replies within a day.
          </p>
          <div className="relative mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              { icon: Mail, label: "Email", value: "info@dominatorskhulna.com" },
              { icon: Phone, label: "Phone", value: "+880 1XXX-XXXXXX" },
              { icon: MapPin, label: "Location", value: "Khulna, Bangladesh" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl bg-white/15 p-5 text-white backdrop-blur transition hover:bg-white/25">
                <Icon className="mx-auto h-6 w-6" />
                <p className="mt-2 text-xs font-bold uppercase tracking-widest text-red-100">{label}</p>
                <p className="mt-1 text-sm font-bold">{value}</p>
              </div>
            ))}
          </div>
          <p className="relative mt-8 text-xs text-red-100">
            © {new Date().getFullYear()} Dominator&apos;s Khulna • Dream, Prepare, Achieve.
          </p>
        </div>
      </section>
    </main>
  );
}
