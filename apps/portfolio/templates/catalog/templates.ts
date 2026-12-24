import type { TemplateDetails } from "@/features/templates/data/template-details";
// The catalog, not the registry: the registry's loaders would pull every template's fonts into
// pages that only list templates (P-1).
import {
  type PrivateTemplateId,
  type TemplateCatalogEntry,
  templatesCatalog,
} from "@/template-library/catalog";

export type TemplateId = PrivateTemplateId;

export interface TemplateSummary {
  id: TemplateId;
  name: string;
  note: string;
  mood: string;
  image: string;
  audience: string;
  strengths: string[];
  isPremium?: boolean;
}

export const templates: TemplateSummary[] = (
  Object.entries(templatesCatalog) as [TemplateId, TemplateCatalogEntry][]
)
  // Listed field by field: the design stays behind (it is served through templateDetails).
  .map(([id, entry]) => ({
    id,
    name: entry.name,
    note: entry.note,
    mood: entry.mood,
    audience: entry.audience,
    strengths: entry.strengths,
    image: entry.image,
    isPremium: Boolean(entry.isPremium),
  }));

export function isTemplateId(value: string): value is TemplateId {
  return value in templatesCatalog;
}

export function isPremiumTemplate(templateId: string): boolean {
  return Boolean(templatesCatalog[templateId as TemplateId]?.isPremium);
}

export const templateDetails: Record<TemplateId, TemplateDetails> = Object.fromEntries(
  Object.entries(templatesCatalog).map(([id, entry]) => [id, entry.design]),
) as unknown as Record<TemplateId, TemplateDetails>;
