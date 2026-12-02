import type { Metadata } from "next"
import AboutThisOffer from "@/app/components/AboutThisOffer"
import OfferCta from "@/app/components/OfferCta"
import OfferCards from "@/app/components/OffersCards"
import OffersTopSection from "@/app/components/OffersTopSection"
import TermsConditionBox from "@/app/components/TermsConditionBox"
import type SponsorOffer from "@/types/sponsorOfferTypes"
const shareImg = "/DigitalSwag_url.png"

export async function generateMetadata({
  params,
}: {
  params: { brand: string; id: string; slug: string }
}): Promise<Metadata> {
  const { id, slug, brand } = await params

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/offers?filters[id]=${id}`,
    {
      cache: "no-store",
    },
  )

  /*   if (!res.ok) return {} */

  const offer: SponsorOffer = await res.json()
  const { offer_title, tagline, logo_url, sponsor_name } = offer?.data[0] ?? {}

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://joinfost.io"
  const pageUrl = `${siteUrl}/offers/${brand}/${id}/${slug}`

  const ogImage = shareImg
    ? {
        url: shareImg,
        width: 1200,
        height: 630,
        alt: offer_title ?? sponsor_name,
      }
    : undefined

  return {
    title: offer_title ?? sponsor_name,
    description: tagline,
    openGraph: {
      type: "website",
      title: offer_title ?? sponsor_name,
      description: tagline,
      url: pageUrl,
      siteName: "FOST Digital Marketplace",
      ...(ogImage && { images: [ogImage] }),
    },
    twitter: {
      card: "summary_large_image",
      title: offer_title ?? sponsor_name,
      description: tagline,
      ...(ogImage && { images: [ogImage.url] }),
    },
  }
}

export default async function OfferPage({
  params,
}: {
  params: { brand: string; id: string; slug: string }
}) {
  const { id } = await params

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/offers?filters[id]=${id}&populate=*`,
    {
      cache: "no-store",
    },
  )
  /*  if (!res.ok) {
    throw new Error("Failed to fetch offers")
  } */
  const offer: SponsorOffer = await res.json()

  const {
    offer_desc,
    what_you_get,
    redeem_step_01,
    redeem_step_02,
    redeem_step_03,
    redeem_step_04,
    terms,
  } = offer?.data[0] || {}

  return (
    <div className="text-white pb-10">
      <OffersTopSection offer={offer} />
      <AboutThisOffer offerDescription={offer_desc} />
      <OfferCards
        whatYouGet={what_you_get}
        redeemSteps1={redeem_step_01}
        redeemSteps2={redeem_step_02}
        redeemSteps3={redeem_step_03}
        redeemSteps4={redeem_step_04}
      />
      <TermsConditionBox offer={offer.data[0]} />
      <OfferCta offer={offer.data[0]} />
    </div>
  )
}
