import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

// Define los idiomas soportados
export const locales = ["en", "es"];
export const defaultLocale = "en";

export default getRequestConfig(async ({ requestLocale }) => {
  // Obtener el locale de la solicitud
  let locale = await requestLocale;

  // Validar que el locale existe en nuestra lista de locales
  if (!locale || !locales.includes(locale)) {
    locale = defaultLocale;
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
