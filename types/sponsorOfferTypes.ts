export type SponsorOfferItem = {
  documentId: string
  offer_documentId: string
  offer_id: string
  sponsor: {
    sponsor_name: string
    sponsor_url: string
    logo_url: string
  }
  sponsor_name: string
  sponsor_url: string
  logo_url: string
  offer_type: {
    offer_name: string
  }
  id: string
  sponsor_id: string
  offer_type_id: string
  offer_title: string
  tagline: string
  cta_text: string
  offer_value: number
  badge_label: string
  is_active: boolean
  landing_url: string | null
  created_at: string
  updated_at: string
  offer_desc: string
  what_you_get: string
  redeem_step_01: string
  redeem_step_02: string
  redeem_step_03: string
  redeem_step_04: string
  coupon_code: string
  discount_amount: string
  price_after_discount: string
  audience: string
  redemption_method: string
  expires_days: number
  terms: string
  useful_link_1: string
  useful_link_2: string
  course_link: string
  contact_email: string
}

type SponsorOffer = {
  data: SponsorOfferItem[]
}

export default SponsorOffer
