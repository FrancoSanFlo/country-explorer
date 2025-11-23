import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "./i18n";

export default createMiddleware({
  // Una lista de todos los locales soportados
  locales,

  // Usado cuando no se encuentra un locale
  defaultLocale,

  // Detección automática de locale basada en el navegador
  localeDetection: true,

  // Prefijo de locale en la URL - siempre mostrar el locale
  localePrefix: "always",
});

export const config = {
  // Matcher para todas las rutas excepto api, _next/static, _next/image, favicon.ico, etc.
  matcher: ["/", "/(es|en)/:path*", "/((?!_next|_vercel|.*\\..*).*)"],
};
