import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import Hero from "@/app/components/sections/home/Hero";
import Features from "@/app/components/sections/home/Features";
import Steps from "@/app/components/sections/home/Steps";
import CTA from "@/app/components/sections/home/CTA";
import { getDictionary } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <Navbar />
      <main>
        <Hero dict={dict} />
        <Features />
        <Steps />
        <CTA />
      </main>
      <Footer />
    </>
  );
}