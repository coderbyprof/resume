import type { ResumeData, SectionId, TemplateId } from "@/types/resume";
import type { ResumeAccentTokens } from "@/lib/resume-accent";
import { TemplateClassic } from "./classic";
import { TemplateModern } from "./modern";
import { TemplateMinimal } from "./minimal";
import { TemplateExecutive } from "./executive";
import { TemplateSplit } from "./split";
import { TemplateBanded } from "./banded";
import { TemplatePhoto } from "./template-photo";
import { TemplateRated } from "./template-rated";

const PHOTO_IDS = new Set<TemplateId>([
  "photoColumn",
  "photoSidebar",
  "photoHero",
  "photoSerif",
  "photoSplit",
]);

const RATED_IDS = new Set<TemplateId>([
  "rateStars",
  "rateBars",
  "rateLines",
  "rateDots",
  "rateCompact",
]);

const CLASSIC_IDS = new Set<TemplateId>([
  "classic",
  "atlas",
  "meridian",
  "horizon",
  "metro",
  "slate",
]);

const MODERN_IDS = new Set<TemplateId>([
  "modern",
  "pacific",
  "forge",
  "rift",
  "lattice",
  "solstice",
]);

const MINIMAL_IDS = new Set<TemplateId>([
  "minimal",
  "nova",
  "echo",
  "nord",
  "zenith",
]);

const EXEC_IDS = new Set<TemplateId>([
  "executive",
  "summit",
  "ember",
  "apex",
]);

const SPLIT_IDS = new Set<TemplateId>(["split", "prism"]);

const BAND_IDS = new Set<TemplateId>(["quartz", "vault"]);

export type ResumeTemplateProps = {
  templateId: TemplateId;
  data: ResumeData;
  sectionOrder: SectionId[];
  polishLevel: number;
  accent: ResumeAccentTokens;
};

export function ResumeTemplateView({
  templateId,
  data,
  sectionOrder,
  polishLevel,
  accent,
}: ResumeTemplateProps) {
  if (PHOTO_IDS.has(templateId)) {
    return (
      <TemplatePhoto
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
      />
    );
  }
  if (RATED_IDS.has(templateId)) {
    return (
      <TemplateRated
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
      />
    );
  }
  if (SPLIT_IDS.has(templateId)) {
    return (
      <TemplateSplit
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
        prism={templateId === "prism"}
      />
    );
  }
  if (BAND_IDS.has(templateId)) {
    return (
      <TemplateBanded
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
      />
    );
  }
  if (CLASSIC_IDS.has(templateId)) {
    return (
      <TemplateClassic
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
      />
    );
  }
  if (MODERN_IDS.has(templateId)) {
    return (
      <TemplateModern
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
      />
    );
  }
  if (MINIMAL_IDS.has(templateId)) {
    return (
      <TemplateMinimal
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
      />
    );
  }
  if (EXEC_IDS.has(templateId)) {
    return (
      <TemplateExecutive
        templateId={templateId}
        data={data}
        sectionOrder={sectionOrder}
        polishLevel={polishLevel}
        accent={accent}
      />
    );
  }

  return (
    <TemplateClassic
      templateId="classic"
      data={data}
      sectionOrder={sectionOrder}
      polishLevel={polishLevel}
      accent={accent}
    />
  );
}
