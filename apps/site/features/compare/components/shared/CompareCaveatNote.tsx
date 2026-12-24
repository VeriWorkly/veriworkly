import Link from "next/link";

import { formatCheckedOn } from "../../data/competitors";

interface CompareCaveatNoteProps {
  /** ISO date the prices were checked. */
  checkedOn: string;
  competitorName?: string;
  className?: string;
}

/** The method and the disclosure: how the data was checked, that we make VeriWorkly, and how to report an error. */
export const CompareCaveatNote = ({
  checkedOn,
  competitorName,
  className,
}: CompareCaveatNoteProps) => {
  const who = competitorName ?? "each builder";
  const site = competitorName ? `${competitorName}'s website` : "each provider's website";

  return (
    <p className={`text-muted max-w-3xl text-sm leading-6 ${className ?? ""}`}>
      Pricing and features for {who} were checked on {formatCheckedOn(checkedOn)} against the
      provider&apos;s public pricing, help and product pages, in US dollars. Prices change, so check{" "}
      {site} before you pay. We make VeriWorkly, so read this as our side of the comparison; if
      something here is wrong,{" "}
      <Link href="/contact" className="underline underline-offset-4">
        tell us
      </Link>
      .
    </p>
  );
};

export default CompareCaveatNote;
