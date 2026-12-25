"use server"

import { auth } from "@/auth.config"
import type { EpaycoResponse } from "@/types"

export async function getRefPaycoData(refPayco: string) {
  try {
    const session = await auth()
    if (!session) {
      return { ok: false }
    }

    if (!refPayco) {
      return { ok: false }
    }

    const url = `https://secure.epayco.co/validation/v1/reference/${encodeURIComponent(refPayco)}`
    const apiKey =
      process.env.EPAYCO_PUBLIC_KEY ?? process.env.NEXT_PUBLIC_EPAYCO_KEY
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
      },
      cache: "no-store"
    })
    if (!response.ok) {
      return { ok: false }
    }

    const dataPayco = (await response.json()) as EpaycoResponse
    if (!dataPayco?.success || !dataPayco.data) {
      return { ok: false }
    }

    return { ok: true, dataPayco }
  } catch (error) {
    return { ok: false }
  }
}
