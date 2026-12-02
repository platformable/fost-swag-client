// app/actions/claim-offer.ts
"use server"

export async function claimOffer(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase()
  const offer_documentID = String(formData.get("offer_documentID"))
  const offer_title = String(formData.get("offer_title"))
  const offer_type = String(formData.get("offer_type"))
  const sponsor_name = String(formData.get("sponsor_name"))
  const offer_value = String(formData.get("offer_value"))
  const contact_email = String(formData.get("contact_email"))

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, error: "Email no válido" }
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/claim-offers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: {
        email,
        offer_title,
        offer_type,
        sponsor_name,
        offer_value,
        contact_email,
        offer_documentID,
      },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => null)
    return { ok: false, error: err?.error?.message ?? "No se pudo registrar" }
  }
  return { ok: true }
}
