import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { InjurySlug } from "@/data/injuries";
import injuryImages from "@/data/injury-images.json";

type InjuryDiagramSize = "compact" | "education";

interface InjuryDiagramProps {
  slug: InjurySlug;
  caption?: string;
  imageHref?: string;
  size?: InjuryDiagramSize;
}

export function InjuryDiagram({ slug, caption, imageHref, size = "compact" }: InjuryDiagramProps) {
  const image = injuryImages[slug];
  const frameSize = size === "education" ? "h-72 sm:h-80 max-w-2xl" : "h-44";
  const imagePadding = size === "education" ? "p-3" : "p-2";
  const illustration = (
    <div className={`mx-auto w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white ${frameSize}`}>
      <Image
        unoptimized
        src={`/images/injuries/${image.file}`}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={`h-full w-full object-contain ${imagePadding}`}
      />
    </div>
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
