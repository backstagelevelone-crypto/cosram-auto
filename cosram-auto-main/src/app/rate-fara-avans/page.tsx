import type { Metadata } from "next";
import RateFaraAvansForm from "@/components/RateFaraAvansForm";

export const metadata: Metadata = {
  title: "Solicitare rate fără avans | COSRAM Auto",
  description: "Completează solicitarea pentru achiziția unei mașini în rate fără avans.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

type PageProps = {
  searchParams: Promise<{ masina?: string; pret?: string; sursa?: string }>;
};

export default async function RateFaraAvansPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#f4f5f7] px-4 py-8 sm:py-12">
      <RateFaraAvansForm
        initialCar={params.masina || ""}
        initialPrice={params.pret || ""}
        source={params.sursa || "Meta Ads"}
      />
    </main>
  );
}
