import Link from "next/link";
import { Clock, ArrowRight, Headphones, BookOpen, PenLine, Mic } from "lucide-react";

export default function TestCard({ number }) {
  const padded = String(number).padStart(2, "0");
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-red-100">
      <div className="bg-gradient-to-r from-red-500 to-rose-500 px-5 py-4">
        <p className="text-xs font-bold uppercase tracking-widest text-red-100">Full-Length Test</p>
        <h3 className="mt-0.5 text-xl font-extrabold text-white">Mock Test {padded}</h3>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        {/* skill indicators */}
        <div className="flex items-center gap-2">
          {[
            { icon: Headphones, label: "L" },
            { icon: BookOpen, label: "R" },
            { icon: PenLine, label: "W" },
            { icon: Mic, label: "S" },
          ].map(({ icon: Icon, label }) => (
            <span
              key={label}
              title={label}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition group-hover:bg-red-500 group-hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </span>
          ))}
          <span className="ml-auto text-xs font-semibold text-gray-400">4 Skills</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <Clock className="h-4 w-4 text-red-400" />
          <span className="font-semibold">2h 45m</span>
          <span className="text-gray-400">• Real exam format</span>
        </div>
        <Link
          href="/practice"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-500 hover:text-white"
        >
          Start Test <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
