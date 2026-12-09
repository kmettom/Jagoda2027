// Shapes of the project data the page queries (see projectQuery in queries.js)
import type { PortableTextBlock } from "@portabletext/types";

export interface ProjectImageData {
  _key?: string;
  asset?: { _ref: string };
  alt?: string;
  hotspot?: { x: number; y: number };
  lqip?: string;
}

export interface ProjectImagesBlockData {
  _type: "projectImagesBlock";
  _key: string;
  layout: "three" | "wide" | "left" | "middle" | "right";
  images?: ProjectImageData[];
}

export interface ProjectTextBlockData {
  _type: "projectTextBlock";
  _key: string;
  heading: string;
  body: PortableTextBlock[];
  column: "middle" | "right";
  showContents?: boolean;
}

export type ProjectSection = ProjectImagesBlockData | ProjectTextBlockData;

export interface ProjectSummary {
  title: string;
  slug: string;
  services?: string[];
  year?: string;
  context?: string;
}

export interface ProjectData extends ProjectSummary {
  client?: string;
  shortDescription: string;
  website?: { label?: string; url?: string };
  coverImage?: ProjectImageData;
  sections?: ProjectSection[];
  seoTitle?: string;
  seoDescription?: string;
  others: ProjectSummary[];
}

// Anchor id for a text section, used by the contents list
export const sectionAnchor = (key: string) => `section-${key}`;
