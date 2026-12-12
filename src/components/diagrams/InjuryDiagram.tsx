import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { InjurySlug } from "@/data/injuries";
import injuryImages from "@/data/injury-images.json";

interface InjuryDiagramProps {
  slug: InjurySlug;
  caption?: string;
  imageHref?: string;
}

export function InjuryDiagram({ slug, caption, imageHref }: InjuryDiagramProps) {
  const image = injuryImages[slug];
  const illustration = (
    <Image
      unoptimized
      src={`/images/injuries/${image.file}`}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className="bg-white rounded-xl overflow-hidden object-contain w-full h-44 p-2 border border-slate-200/80"
    />
  );

  return (
    <figure className="min-w-0 space-y-2" data-injury-illustration={slug}>
      {imageHref ? <Link href={imageHref} className="block rounded-xl">{illustration}</Link> : illustration}
      <figcaption className="space-y-1 text-center text-[11px] leading-4 text-slate-500">
        {caption && <p className="text-xs leading-5">{caption}</p>}
        <p>
          {image.creator} ·{" "}
          <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" title={image.title} className="underline underline-offset-2 hover:text-slate-700">Wikimedia Commons</a>
          {" · "}
          <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-slate-700">{image.license}</a>
          {" · "}{image.changes}.
        </p>
      </figcaption>
    </figure>
  );
}
