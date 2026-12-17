import type { Metadata } from "next";

export function pageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | BizGuide`,
      description,
      url: path,
    },
  };
}