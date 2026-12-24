import { redirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { SERVICE_SEGMENTS } from "@/data/segments";

export function generateStaticParams() {
  return SERVICE_SEGMENTS.map((s) => ({ slug: s.slug }));
}

export default async function ShortServiceRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/${DEFAULT_LOCALE}/services/${slug}`);
}
