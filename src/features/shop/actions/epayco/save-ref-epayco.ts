"use server"

import { revalidatePath } from "next/cache"
import { auth } from "@/auth.config"
import { prisma } from "@/libs/prisma-config"
import type { EpaycoResponse, UserOrder } from "@/types"

type PaymentValidationResult =
  | { valid: false }
  | { valid: true; status: "approved" | "pending" | "cancelled" }

export async function saveRefEpayco(
  refPayco: string,
  orderId: UserOrder["id"]
) {
  try {
    const session = await auth()
    if (!session?.user) return { ok: false }
    if (!refPayco || !orderId) return { ok: false }

    const order = await prisma.order.findUnique({
      where: {
        id: orderId
      }
    })
    if (!order) return { ok: false }

    const isOwnerOrAdmin =
      order.userId === session.user.id || session.user.role === "admin"
    if (!isOwnerOrAdmin) return { ok: false }

    if (order.orderStatus !== "pending" && order.orderStatus !== "cancelled") {
      return { ok: true }
    }

    const validation = await validateEpaycoPayment(refPayco, order)
    if (!validation.valid) return { ok: false }

    await prisma.order.update({
      where: {
        id: orderId
      },
      data: {
        transactionId: refPayco,
        orderStatus: validation.status,
        paidAt: validation.status === "approved" ? new Date() : null
      }
    })

    revalidatePath("/admin/orders")
    revalidatePath("/dashboard/purchases")
    revalidatePath("/dashboard/purchases/order")
    revalidatePath("/dashboard/purchases/order/[id]", "page")
    revalidatePath("/shop/payment")

    return { ok: true }
  } catch {
    return { ok: false }
  }
}

async function validateEpaycoPayment(
  refPayco: string,
  order: { id: string; total: number }
): Promise<PaymentValidationResult> {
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

  if (!response.ok) return { valid: false }

  const payload = (await response.json()) as EpaycoResponse
  if (!payload?.success || !payload.data) return { valid: false }

  const { data } = payload

  if (data.x_id_invoice !== order.id) return { valid: false }

  if (data.x_currency_code?.toUpperCase() !== "COP") return { valid: false }

  const expectedAmount = Math.round(order.total)
  const paidAmount = Number(data.x_amount)
  const paidAmountOk =
    data.x_amount_ok !== undefined && data.x_amount_ok !== null
      ? Number(data.x_amount_ok)
      : paidAmount

  const amountsMatch =
    Number.isFinite(paidAmount) &&
    Number.isFinite(paidAmountOk) &&
    paidAmount > 0 &&
    Math.abs(paidAmount - expectedAmount) <= 1 &&
    Math.abs(paidAmountOk - expectedAmount) <= 1

  const codResponse = Number(data.x_cod_response)
  const isAccepted =
    data.x_response === "Aceptada" &&
    (codResponse === 1 || data.x_response_reason_text === "Aprobada")
  const isPending = data.x_response === "Pendiente" || codResponse === 3

  if (isAccepted) {
    if (!amountsMatch) return { valid: false }
    return { valid: true, status: "approved" }
  }

  if (isPending) {
    return { valid: true, status: "pending" }
  }

  return { valid: true, status: "cancelled" }
}
