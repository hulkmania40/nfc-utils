"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

export function PasswordCopy({ password }: { password: string }) {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  async function copyPassword() {
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setCopyFailed(false)
    } catch {
      setCopied(false)
      setCopyFailed(true)
    }
  }

  if (!password) {
    return (
      <p className="mt-6 text-sm text-muted-foreground">
        Set <code className="font-mono text-foreground">ROOM_PASSWORD</code> in
        your environment to show your password here.
      </p>
    )
  }

  return (
    <div className="mt-6">
      <p
        aria-label="Password"
        className="rounded-xl border bg-background px-4 py-3 font-mono text-base break-all select-all"
      >
        {password}
      </p>
      <Button
        className="mt-4 h-11 w-full rounded-xl"
        onClick={copyPassword}
      >
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copied ? "Copied" : "Copy password"}
      </Button>
      {copyFailed && (
        <p role="status" className="mt-3 text-center text-sm text-destructive">
          Couldn&apos;t copy. Select the password above to copy it manually.
        </p>
      )}
    </div>
  )
}
