export type Locale = "en" | "fr";

export type Copy = {
  subtitle: [string, string, string];
  warning: string;
  label: string;
  placeholder: string;
  button: string;
  buttonLoading: string;
  ok: string;
  err: string;
  transmitting: string;
};

export const COPY: Record<Locale, Copy> = {
  en: {
    subtitle: [
      "I built a horror game based on my videos.",
      "You are one of the first to know it exists.",
      "Enter your email to get early access when it launches.",
    ],
    warning: "Free to play. Browser only. No download.",
    label: "Get early access →",
    placeholder: "Your email address",
    button: "NOTIFY ME",
    buttonLoading: "SENDING…",
    ok: "THE BROADCAST WILL FIND YOU.",
    err: "THE SIGNAL WAS LOST. TRY AGAIN.",
    transmitting: "…TRANSMITTING…",
  },
  fr: {
    subtitle: [
      "J'ai créé un jeu d'horreur basé sur mes vidéos.",
      "Tu es parmi les premiers à savoir qu'il existe.",
      "Entre ton email pour recevoir l'accès en avant-première.",
    ],
    warning: "Gratuit. Sur navigateur. Sans téléchargement.",
    label: "Accès anticipé →",
    placeholder: "Ton adresse email",
    button: "M'AVERTIR",
    buttonLoading: "ENVOI…",
    ok: "LA TRANSMISSION TE TROUVERA.",
    err: "LE SIGNAL A ÉTÉ PERDU. RÉESSAIE.",
    transmitting: "…TRANSMISSION…",
  },
};

// ISO-3166 alpha-2 codes for countries where French is an official or
// widely-used language. Covers Europe (FR, BE, CH, LU, MC), Quebec (CA
// falls through to Accept-Language check), and Francophone Africa +
// French overseas territories.
const FR_COUNTRIES = new Set([
  "FR", "BE", "CH", "LU", "MC",
  "MA", "TN", "DZ",
  "SN", "CI", "ML", "BF", "NE", "TG", "BJ", "GN", "GA",
  "CG", "CD", "CM", "MG", "DJ", "KM", "TD", "CF", "RW", "BI",
  "MU", "SC", "VU", "HT",
  "GP", "MQ", "GF", "RE", "YT", "PF", "NC", "PM", "WF", "BL", "MF",
]);

function acceptLanguagePrefersFrench(header: string | null): boolean {
  if (!header) return false;
  // Very small parser: split by comma, look at the first tag that has a
  // higher-or-equal q than the best non-French tag seen so far.
  const parts = header.split(",").map((p) => p.trim());
  let bestFr = -1;
  let bestOther = -1;
  for (const part of parts) {
    const [tag, ...params] = part.split(";").map((s) => s.trim());
    if (!tag) continue;
    const qParam = params.find((p) => p.startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    if (Number.isNaN(q)) continue;
    const primary = tag.toLowerCase().split("-")[0];
    if (primary === "fr") {
      if (q > bestFr) bestFr = q;
    } else if (primary && primary !== "*") {
      if (q > bestOther) bestOther = q;
    }
  }
  return bestFr > 0 && bestFr >= bestOther;
}

export function pickLocale({
  country,
  acceptLanguage,
  override,
}: {
  country?: string | null;
  acceptLanguage?: string | null;
  override?: string | null;
}): Locale {
  if (override === "fr" || override === "en") return override;
  if (country && FR_COUNTRIES.has(country.toUpperCase())) return "fr";
  if (acceptLanguagePrefersFrench(acceptLanguage ?? null)) return "fr";
  return "en";
}
