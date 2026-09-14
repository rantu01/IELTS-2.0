import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SkillCard({ icon: Icon, title, description, accent, href = "/practice" }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-red-100">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-rose-400 to-pink-400 opacity-0 transition-opacity group-hover:opacity-100" />
      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${accent}`}>
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-500">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-red-500 transition hover:gap-2.5 hover:text-red-600"
      >
        Explore <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
