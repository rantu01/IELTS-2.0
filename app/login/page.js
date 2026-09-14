"use client";

import Link from "next/link";
import { Mail, Lock, GraduationCap, Eye } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-red-50 via-pink-50/60 to-white px-4 py-14">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-red-100 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-pink-100 blur-3xl" />
      <div className="dot-grid pointer-events-none absolute right-10 top-10 hidden h-36 w-36 opacity-60 md:block" />

      <div className="relative w-full max-w-md overflow-hidden rounded-[1.8rem] border border-red-100 bg-white shadow-2xl shadow-red-100">
        <div className="bg-gradient-to-r from-red-500 to-rose-500 px-8 pb-8 pt-7 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur">
            <GraduationCap className="h-7 w-7" />
          </span>
          <h1 className="mt-3 text-2xl font-extrabold text-white">Welcome Back</h1>
          <p className="mt-1 text-sm text-red-100">
            Log in to continue your IELTS journey with Dominator&apos;s Khulna
          </p>
        </div>

        <form className="space-y-4 px-8 py-8" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-gray-700">Email address</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-gray-700">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100"
              />
              <button type="button" aria-label="Show password" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500">
                <Eye className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 font-medium text-gray-600">
              <input type="checkbox" className="h-4 w-4 rounded accent-red-500" /> Remember me
            </label>
            <Link href="/login" className="font-bold text-red-500 hover:text-red-600">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-red-500 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-600"
          >
            Login
          </button>

          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            <span className="h-px flex-1 bg-gray-200" /> or <span className="h-px flex-1 bg-gray-200" />
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2.5 rounded-full border border-gray-200 py-3 text-sm font-bold text-gray-700 transition hover:border-red-200 hover:bg-red-50"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white font-extrabold text-red-500 shadow">
              G
            </span>
            Or continue with Google
          </button>

          <p className="pt-2 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/login" className="font-bold text-red-500 hover:text-red-600">
              Create account
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
