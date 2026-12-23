import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import EnergyCalculator from "@/energy-lab/components/EnergyCalculator";
import { ENERGY_CALCULATOR_PATH, ENERGY_CALCULATOR_URL } from "@/energy-lab/route";
import { buildPageMetadata } from "@/seo/metadata";
import "@/energy-lab/calculator.scss";
import "@/energy-lab/fuel.scss";

export async function generateMetadata({ params }) {
  params = await params;
  if (params.locale !== "en") return {};
  const metadata = buildPageMetadata({
    locale: "en",
    path: ENERGY_CALCULATOR_PATH,
    title: "Running & Cycling Energy Calculator: Oxygen Demand and Calories",
    description: "Estimate oxygen demand, percentage of VO₂max and calories from your running pace or cycling power. Compare efforts and optionally explore carbohydrate and fat use."
  });

  // There is no Serbian translation of this tool yet.
  return { ...metadata, alternates: { canonical: metadata.alternates.canonical } };
}

export default async function EnergyCalculatorPage({ params }) {
  params = await params;
  if (params.locale === "sr") redirect(ENERGY_CALCULATOR_URL);
  if (params.locale !== "en") notFound();

  return (
    <>
      <EnergyCalculator />
      <section className="section section--narrow" aria-labelledby="energy-example">
        <div className="container">
          <h2 id="energy-example">Compare the oxygen cost of two running paces</h2>
          <p>Choose Running, enter your weight, then set the pace to 5:30/km and select Pin to compare. Change the pace to 5:00/km to see how the estimated oxygen demand and calories change. For cycling, use power in watts instead.</p>
          <p>These are estimates for steady efforts, not measurements of your VO₂max or lactate thresholds. Fuel estimates are optional and separate. They describe estimated carbohydrate and fat use, not how much to eat.</p>
          <p><Link className="inline-link" href="/en/resources/threshold-training">Read the guide to threshold training</Link></p>
        </div>
      </section>
    </>
  );
}
