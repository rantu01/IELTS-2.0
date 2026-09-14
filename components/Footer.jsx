import Link from "next/link";
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Globe,
  Video,
  Send,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Get in touch band */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">Email</p>
              <p className="font-semibold text-white">info@dominatorskhulna.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">Phone</p>
              <p className="font-semibold text-white">+880 1XXX-XXXXXX</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">Location</p>
              <p className="font-semibold text-white">Khulna, Bangladesh</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500 text-white">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-extrabold text-white">
                idp <span className="font-semibold text-gray-300">IELTS</span>
              </span>
              <span className="block text-xs font-bold uppercase tracking-widest text-red-400">
                Dominator&apos;s Khulna
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
            Empowering students in Khulna with real exam-format practice,
            detailed feedback and a supportive community — Dream, Prepare,
            Achieve.
          </p>
          <div className="mt-5 flex gap-3">
            {[Globe, Video, Send].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-300 transition hover:bg-red-500 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["Home", "/"],
              ["Mock Tests", "/mock-tests"],
              ["Practice", "/practice"],
              ["About Us", "/about-us"],
            ].map(([label, href]) => (
              <li key={href + label}>
                <Link href={href} className="text-gray-400 transition hover:text-red-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">IELTS Skills</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {["Listening", "Reading", "Writing", "Speaking"].map((s) => (
              <li key={s}>
                <Link href="/practice" className="text-gray-400 transition hover:text-red-400">
                  {s} Practice
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-gray-500 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Dominator&apos;s Khulna • idp IELTS Preparation Platform. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
