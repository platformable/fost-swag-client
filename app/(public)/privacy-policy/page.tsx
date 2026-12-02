import { getPages } from "@/utils/getPages"

export default async function PrivacyPolicyPage() {
  const pageData = await getPages("Privacy Policy")

  const content = { __html: pageData[0]?.content ?? "" }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8  min-h-full text-white">
      <h1 className="text-3xl font-bold">{pageData[0]?.title}</h1>
      <div dangerouslySetInnerHTML={content} />
    </div>
  )
}
