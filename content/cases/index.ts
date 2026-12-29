import { balancefit } from "./balancefit";
import { lasunka } from "./lasunka";
import { caseSlugs } from "./slugs";
import type { Case } from "./types";

export type { Case, CaseText } from "./types";

/** All cases, in the order they appear on the site. */
export const cases: Case[] = [lasunka, balancefit];

if (cases.map((c) => c.slug).join() !== caseSlugs.join()) {
  throw new Error("content/cases/slugs.ts and content/cases/index.ts list different cases");
}

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
