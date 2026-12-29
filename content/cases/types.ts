import type { StaticImageData } from "next/image";

/** Text of one case in one language. */
export type CaseText = {
  title: string;
  /** Your role in the project. */
  role: string;
  /** Kind of project, e.g. «Concept redesign». */
  type: string;
  /** One or two sentences: card, case header, search result and sharing description. */
  summary: string;
  tags: string[];
  coverAlt: string;
  shareAlt: string;
  /** Alt text and caption of the pictures inside the text, in order. */
  images: { alt: string; caption: string }[];
  /** 4–5 paragraphs. */
  body: string[];
};

export type Case = {
  /** Address of the case: /cases/<slug>. */
  slug: string;
  /** Order number on cards, «01». */
  number: string;
  year: number;
  /** Cover in the aspect-cover ratio (4:3). */
  cover: StaticImageData;
  /** Picture for link previews (1200×630). */
  share: StaticImageData;
  /** Pictures inside the text (4:3). */
  images: StaticImageData[];
  /** Numbers (from 0) of the pictures that are tall screenshots: shown on a laptop screen that scrolls. */
  scrollImages?: number[];
  /** Optional photo behind the laptop for a scrolling picture, by picture number. */
  scrollBackgrounds?: Record<number, StaticImageData>;
  text: { en: CaseText; uk: CaseText };
};
