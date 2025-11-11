"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

export default function Page() {
  const formRef = React.useRef<HTMLFormElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const formData = new FormData(formRef.current as HTMLFormElement)
    const token = formData.get('cf-turnstile-response')

    const res = await fetch('/api/verify', {
      method: 'POST',
      body: JSON.stringify({ token }),
      headers: {
        'content-type': 'application/json'
      }
    })

    const data = await res.json()

    console.log(data)

    if (data.success) {
      console.log('Token verified')
    } else {
      console.log('Token verification failed')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col gap-8 px-6 py-12">
        <div className="flex flex-col items-center gap-2">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={24}
            priority
          />
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Welcome back
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Enter your credentials to sign in
          </p>
        </div>

        <form onSubmit={handleSubmit} ref={formRef} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-zinc-900 dark:text-zinc-100"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="h-12 rounded-lg border border-zinc-300 bg-white px-4 text-base text-zinc-900 placeholder-zinc-400 transition-[border-color,box-shadow] focus:border-zinc-900 focus:outline-none focus:ring-3 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-400/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-zinc-900 dark:text-zinc-100"
              >
                Password
              </label>
            </div>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="h-12 rounded-lg border border-zinc-300 bg-white px-4 text-base text-zinc-900 placeholder-zinc-400 transition-[border-color,box-shadow] focus:border-zinc-900 focus:outline-none focus:ring-3 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-400/10"
            />
          </div>

          <Turnstile
            siteKey="1x00000000000000000000AA"
            className="cf-turnstile [&>iframe]:w-full"
            options={{
              theme: "light",
            }}
          />

          <button
            type="submit"
            className="mt-2 flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-50 disabled:cursor-not-allowed dark:hover:bg-[#ccc]"
          >
            Sign in
          </button>
        </form>
        <Link
          href="/"
          className="text-center text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          ← Back to home
        </Link>
      </main>
    </div>
  );
}
