import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MacroModuleDetail from "@/components/quant/MacroModuleDetail";
import TradingEnginePage from "@/components/quant/TradingEnginePage";

import {
  MACRO_MODULES,
  MODULES,
  TRADING_ENGINE_MODULE,
} from "@/data/quant-content";

/*
 * Route detail modul:
 *   /projects/quantitative-research-toolkit/[module]
 *
 * Hanya proyek quant yang punya modul. id lain atau slug
 * yang tidak dikenal → 404.
 */

const QUANT_PROJECT_ID = "quantitative-research-toolkit";

type ModulePageProps = {
  params: Promise<{ id: string; module: string }>;
};

export function generateStaticParams() {
  return MODULES.map((module) => ({
    id: QUANT_PROJECT_ID,
    module: module.slug,
  }));
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { module } = await params;
  const entry = MODULES.find((item) => item.slug === module);

  if (!entry) {
    return { title: "Module Not Found | Muhammad Nihat" };
  }

  return {
    title: `${entry.title} | Muhammad Nihat`,
    description:
      entry.slug === TRADING_ENGINE_MODULE.slug
        ? TRADING_ENGINE_MODULE.description
        : "Macroeconomic analyst engine — surprise, score and historical Z-score methodology.",
  };
}

export default async function ModulePage({
  params,
}: ModulePageProps) {
  const { id, module } = await params;

  if (id !== QUANT_PROJECT_ID) notFound();

  const entry = MODULES.find((item) => item.slug === module);

  if (!entry) notFound();

  if (entry.kind === "trading") {
    return <TradingEnginePage />;
  }

  const macro = MACRO_MODULES.find((item) => item.slug === module);

  if (!macro) notFound();

  return <MacroModuleDetail module={macro} />;
}
