import "server-only";

const dictionaries = {
  pl: () => import("@/messages/pl.json").then((m) => m.default),
  en: () => import("@/messages/en.json").then((m) => m.default),
};

export async function getDictionary(locale: string) {
  const lang = locale === "en" ? "en" : "pl";
  return dictionaries[lang as keyof typeof dictionaries]();
}