export const getPages = async (pageName: string) => {
  const url = `https://fost-swag-backend.platformable.com/api/pages?filters[title]=${encodeURIComponent(
    pageName,
  )}`

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    const json = await res.json()

    if (Array.isArray(json)) return json

    if (Array.isArray(json.data)) {
      return json.data.map((item: any) => {
        const attrs = item?.attributes ?? item
        return { title: attrs?.title ?? "", content: attrs?.content ?? "" }
      })
    }

    if (json?.data?.attributes) {
      const attrs = json.data.attributes
      return [{ title: attrs?.title ?? "", content: attrs?.content ?? "" }]
    }

    return []
  } catch (err) {
    console.log("getPages error", err)
    return []
  }
}
