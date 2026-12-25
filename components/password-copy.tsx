"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

export function PasswordCopy({
  wifiName,
  password,
}: {
  wifiName: string
  password: string
}) {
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

  return (
    <div className="mt-6 space-y-5">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">WiFi name</p>
        <p className="rounded-xl border bg-background px-4 py-3 font-mono text-base break-all select-all">
          {wifiName}
        </p>
      </div>
      <div>
        <p className="mb-2 text-sm text-muted-foreground">Password</p>
        {password ? (
          <>
            <p className="rounded-xl border bg-background px-4 py-3 font-mono text-base break-all select-all">
              {password}
            </p>
            <Button
              className="mt-4 h-11 w-full rounded-xl"
              onClick={copyPassword}
            >
              {copied ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy password"}
            </Button>
            {copyFailed && (
              <p
                role="status"
                className="mt-3 text-center text-sm text-destructive"
              >
                Couldn&apos;t copy. Select the password above to copy it
                manually.
              </p>
            )}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Set <code className="font-mono text-foreground">ROOM_PASSWORD</code>{" "}
            in your environment to show your password here.
          </p>
        )}
      </div>
    </div>
  )
}
