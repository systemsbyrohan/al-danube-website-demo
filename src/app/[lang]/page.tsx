import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Divisions from "@/components/Divisions";
import Expertise from "@/components/Expertise";
import Direction from "@/components/Direction";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import { getDictionary, hasLocale } from "@/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main>
      <Hero lang={lang} dict={dict} />
      <About dict={dict} />
      <Divisions lang={lang} dict={dict} />
      <Expertise lang={lang} dict={dict} />
      <Direction dict={dict} />
      <Enquiry dict={dict} />
      <Footer lang={lang} dict={dict} />
    </main>
  );
}
