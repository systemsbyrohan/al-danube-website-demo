import Link from "next/link";
import "./globals.css";
import { extra } from "@/content/extra";

// Shown for any unknown address. Bilingual because the language of a broken link is not always known.
export const metadata = { title: "404 | Al Danube" };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
    <main className="flex min-h-svh items-center justify-center p-2 md:p-3">
      <div className="w-full rounded-[var(--radius-panel)] bg-navy-900 px-6 py-24 text-center text-white">
        <p className="text-[clamp(6rem,20vw,14rem)] font-semibold leading-none tracking-tighter text-white/90">404</p>
        <div className="mx-auto mt-8 grid max-w-3xl gap-10 md:grid-cols-2">
          {(["en", "ar"] as const).map((l) => (
            <div key={l} lang={l} dir={l === "ar" ? "rtl" : "ltr"} className={l === "ar" ? "font-[family-name:var(--font-arabic)]" : ""}>
              <h1 className="text-2xl font-medium">{extra[l].notFound.title}</h1>
              <p className="mt-2 text-white/65">{extra[l].notFound.body}</p>
              <Link href={`/${l}`} className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy">
                {extra[l].notFound.home}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
      </body>
    </html>
  );
}
