import { fitDescription, fitTitle } from "@/utils/metadata";

import type { Competitor } from "../types";
import { formatCheckedOn } from "./competitors";

/** "VeriWorkly vs X" already carries the brand, so the suffix is the page's subject, not the brand again. */
export const compareTitle = (competitorName: string) =>
  fitTitle(`VeriWorkly vs ${competitorName}`, "Pricing, ATS & Features");

/** The competitor's own two biggest differences, then the date they were checked (O-10). */
export const compareDescription = (competitor: Pick<Competitor, "metaDescription" | "checkedOn">) =>
  fitDescription(`${competitor.metaDescription} Checked ${formatCheckedOn(competitor.checkedOn)}.`);
