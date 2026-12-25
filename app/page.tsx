import { connection } from "next/server"

import { PasswordCopy } from "@/components/password-copy"

export default async function Page() {
  await connection()

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-5">
      <section className="w-full max-w-sm rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          WiFi Details
        </h1>
        <PasswordCopy
          wifiName="ACT-ai_102831575420"
          password={process.env.ROOM_PASSWORD ?? ""}
        />
      </section>
    </main>
  )
}
