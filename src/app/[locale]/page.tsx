import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { SectionTransition } from "@/components/sections/SectionTransition";
import { SelectedWork } from "@/components/sections/SelectedWork";

type Params = Promise<{ locale: string }>;

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <SectionTransition />
      <SelectedWork />
    </>
  );
}
