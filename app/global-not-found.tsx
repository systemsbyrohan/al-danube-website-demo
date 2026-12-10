import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Al Danube" };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="grid min-h-dvh place-items-center bg-offwhite px-5 font-sans">
        <main className="max-w-lg text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="Al Danube Trading & Technical Services LLC" width={495} height={60} className="mx-auto h-auto w-80 max-w-full" />
          <p className="mt-10 text-6xl font-light text-navy">404</p>
          <h1 className="mt-4 text-2xl">This page is not available</h1>
          <p className="mt-2">
            <a href="/en/" className="font-medium text-navy underline decoration-gold underline-offset-4">Go to the home page</a>
          </p>
          <div lang="ar" dir="rtl" className="mt-8 border-t border-line pt-8">
            <h2 className="text-xl">هذه الصفحة غير متوفرة</h2>
            <p className="mt-2">
              <a href="/ar/" className="font-medium text-navy underline decoration-gold underline-offset-4">العودة إلى الصفحة الرئيسية</a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
