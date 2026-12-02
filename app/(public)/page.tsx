import Fuse from "fuse.js"
import FrontHero from "../components/FrontHero"
import FeatureOffers from "../components/FeatureOffers"

const PAGE_SIZE = 12
/* const BASE = "https://fost-swag-backend.platformable.com/api/offers" */
const BASE = `${process.env.NEXT_PUBLIC_API_URL}/offers`

const LIST_FIELDS = [
  "offer_title",
  "tagline",
  "offer_desc",
  "badge_label",
  "what_you_get",
  "offer_value",
  "cta_text",
  "landing_url",
  "discount_amount",
  "price_after_discount",
  "expires_days",
  "audience",
]

type FeatureOffersProps = {
  offers: {
    data: {
      id: string
      sponsor: {
        sponsor_name: string
        sponsor_url: string
      }

      // sponsor_url is now nested under sponsor
      offer_type: {
        offer_name: string
      }
      categories: {
        category_name: string
      }[]
      offer_title: string
      tagline: string
    }[]
    meta?: {
      pagination: {
        total: number
        page: number
        per_page: number
        total_pages: number
      }
    }
  }
  currentPage?: number
  searchQuery?: string
  selectedCategories?: string[]
}

const getAllOffers = async () => {
  const params = new URLSearchParams()
  params.append("filters[is_active]", "true")
  params.append("pagination[pageSize]", "100")
  LIST_FIELDS.forEach((f, i) => params.append(`fields[${i}]`, f))
  params.append("populate[sponsor]", "true")
  params.append("populate[offer_type]", "true")
  params.append("populate[categories]", "true")

  const res = await fetch(`${BASE}?${params.toString()}`, {
    next: { revalidate: 60 }, // cached, so typing in search doesn't hit Strapi
  })
  if (!res.ok) {
    //console.error("Failed to fetch offers", res.status)
    return {
      data: [],
      meta: {
        pagination: { total: 0, page: 1, per_page: PAGE_SIZE, total_pages: 1 },
      },
    }
  }
  const json = await res.json()
  return { data: json.data ?? [], meta: json.meta }
}

const filterOffers = (offers: any[], query: string, categories: string[]) => {
  let result = offers

  const cats = categories.filter((c) => c && c !== "All")
  if (cats.length) {
    result = result.filter((o) =>
      o.categories?.some((c: { category_name: string }) =>
        cats.includes(c.category_name),
      ),
    )
  }

  const term = query.trim()
  if (term) {
    const fuse = new Fuse(result, {
      keys: [
        { name: "offer_title", weight: 3 },
        { name: "tagline", weight: 2 },
        { name: "badge_label", weight: 2 },
        { name: "sponsor.sponsor_name", weight: 2 },
        { name: "offer_type.offer_name", weight: 1 },
        { name: "categories.category_name", weight: 1 },
        { name: "offer_desc", weight: 1 },
        { name: "what_you_get", weight: 1 },
      ],
      threshold: 0.3,
      ignoreLocation: true,
    })
    result = fuse.search(term).map((r) => r.item)
  }

  return result
}

type SearchParams = {
  search?: string
  page?: string
  category?: string | string[]
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const query = params?.search || ""
  const requestedPage = parseInt(params?.page || "1", 10) || 1
  const rawCategory = params?.category
  const categories = rawCategory
    ? Array.isArray(rawCategory)
      ? rawCategory
      : [rawCategory]
    : []

  const all = await getAllOffers()
  const filtered = filterOffers(all.data, query, categories)

  const total = filtered.length
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const page = Math.min(Math.max(requestedPage, 1), pageCount)
  const data = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const offers: FeatureOffersProps["offers"] = {
    data,
    meta: {
      pagination: { page, per_page: PAGE_SIZE, total_pages: pageCount, total },
    },
  }

  return (
    <main className="">
      <FrontHero initialQuery={query} />
      <FeatureOffers
        offers={offers}
        currentPage={page}
        searchQuery={query}
        selectedCategories={categories}
      />
    </main>
  )
}
