import { headers } from "next/headers";
import LandingClient from "./LandingClient";
import { pickLocale } from "./i18n";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const [params, h] = await Promise.all([searchParams, headers()]);

  const locale = pickLocale({
    override: params.lang,
    country: h.get("x-vercel-ip-country"),
    acceptLanguage: h.get("accept-language"),
  });

  return <LandingClient locale={locale} />;
}
