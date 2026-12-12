import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { InjuryDiagram } from "./InjuryDiagram";
import { INJURY_GUIDES } from "@/data/injuries";
import injuryImages from "@/data/injury-images.json";

const frameClasses = ["bg-white", "rounded-xl", "overflow-hidden", "object-contain", "w-full", "h-44", "p-2", "border", "border-slate-200/80"];

describe("bundled injury illustrations", () => {
  for (const guide of INJURY_GUIDES) {
    const image = injuryImages[guide.slug];

    it(`${guide.slug} uses the verified original PNG`, () => {
      const bytes = readFileSync(`public/images/injuries/${image.file}`);
      expect(bytes.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
      expect(bytes.readUInt32BE(16)).toBe(image.width);
      expect(bytes.readUInt32BE(20)).toBe(image.height);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(image.sha256);
    });

    it(`${guide.slug} renders a local image, the required frame and honest credits`, () => {
      const html = renderToStaticMarkup(React.createElement(InjuryDiagram, {
        slug: guide.slug,
        caption: guide.diagramCaption,
        imageHref: `/injuries/${guide.slug}`,
      }));
      expect(html).toContain(`src="/images/injuries/${image.file}"`);
      expect(html).not.toContain("<svg");
      for (const className of frameClasses) expect(html).toContain(className);
      expect(html).toContain(image.sourceUrl);
      expect(html).toContain(image.licenseUrl);
      expect(html).toContain(image.license);
      expect(html).toContain("Unmodified");
      expect(html).toContain("<figcaption");
      expect(guide.diagramCaption).toMatch(/not|does not/);
      expect(html).not.toMatch(/<a[^>]*>(?:(?!<\/a>)[\s\S])*<a\s/);
    });
  }

  it("prepares existing bundled images without curl or network tooling", () => {
    const output = execFileSync(process.execPath, ["scripts/prepare-injury-images.mjs"], {
      env: { ...process.env, PATH: "" },
      encoding: "utf8",
    });
    expect(output.match(/using verified bundled local image/g)).toHaveLength(3);
    expect(output).not.toContain("restoring");
    const credits = readFileSync("public/images/injuries/SOURCES.txt", "utf8");
    for (const image of Object.values(injuryImages)) {
      expect(credits).toContain(image.file);
      expect(credits).toContain(image.creator);
      expect(credits).toContain(image.licenseUrl);
    }
  });
});
