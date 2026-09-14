import { BadgeCheck, Layers, Timer, ClipboardCheck } from "lucide-react";
import TestCard from "../../components/TestCard";

export default function MockTestsPage() {
  return (
    <main className="flex-1 bg-gradient-to-b from-red-50/70 via-white to-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header badges */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {[
            { icon: Layers, label: "10 Tests" },
            { icon: BadgeCheck, label: "4 Skills" },
            { icon: ClipboardCheck, label: "Real Exam Format" },
          ].map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-600 shadow-sm"
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </span>
          ))}
        </div>

        <div className="mx-auto mt-6 max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            10 Full-Length{" "}
            <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">
              IELTS Mock Tests
            </span>
          </h1>
          <p className="mt-3 text-gray-500">
            Simulate the real exam — Listening, Reading, Writing & Speaking in one
            2h 45m sitting. Track your band, review feedback, repeat.
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-red-50 px-4 py-1.5 text-xs font-bold text-red-600">
            <Timer className="h-3.5 w-3.5" /> Each test • 2h 45m • Timed & auto-scored
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 10 }, (_, i) => (
            <TestCard key={i + 1} number={i + 1} />
          ))}
        </div>

        {/* bottom note */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-dashed border-red-300 bg-red-50/60 px-6 py-5 text-center text-sm text-gray-600">
          <span className="font-bold text-red-600">Pro tip:</span> Take one mock per week,
          review your Writing & Speaking feedback, then drill weak skills in{" "}
          <a href="/practice" className="font-bold text-red-600 underline underline-offset-2">
            Practice
          </a>
          .
        </div>
      </div>
    </main>
  );
}
