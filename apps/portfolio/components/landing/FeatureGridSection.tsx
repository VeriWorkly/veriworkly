import Image from "next/image";
import { Check, Globe2, MousePointer2, PencilLine, Search, Sparkles } from "lucide-react";

// The two templates the "Change the mood" card names, shown as real screenshots.
const moodCards = [
  { name: "Signal", image: "/templates/signal-template-preview.png", tilt: "-rotate-3" },
  { name: "Atelier", image: "/templates/atelier-template-preview.png", tilt: "rotate-3" },
];

const FeatureGridSection = () => {
  return (
    <section className="dark:bg-paper-2 bg-[#11110f] py-32 text-[#f4f2e9] md:py-48">
      <div className="mx-auto w-[min(1360px,calc(100%-48px))] max-sm:w-[min(calc(100%-30px),1360px)]">
        <div className="mb-18 space-y-8" data-reveal>
          <p className="mb-5 text-[0.72rem] font-bold tracking-[0.16em] uppercase">
            Everything required. Nothing to maintain.
          </p>

          <h2 className="max-w-4xl text-[clamp(3.4rem,7vw,7rem)] leading-[0.9] tracking-tighter wrap-normal">
            Your professional presence, already handled.
          </h2>
        </div>

        <div className="grid grid-flow-dense auto-rows-[430px] grid-cols-12 gap-3 max-lg:auto-rows-auto max-lg:grid-cols-1">
          <article
            data-reveal
            className="hover:border-accent dark:bg-panel relative col-span-7 flex overflow-hidden rounded-3xl border border-white/10 bg-[#191916] p-8 transition-all! duration-500 hover:-translate-y-1.5 max-lg:col-auto max-lg:min-h-107.5"
          >
            <div className="flex items-start gap-4">
              <PencilLine size={20} aria-hidden="true" />

              <div>
                <h3 className="max-w-xl text-[clamp(1.7rem,3vw,2.6rem)] leading-[0.95] tracking-[-0.055em]">
                  A form that thinks like an editor
                </h3>

                <p className="mt-3 text-xs leading-7 text-white/50">
                  Only the questions that sharpen your story and VeriWorkly&apos;s product proof.
                </p>
              </div>
            </div>

            <div className="absolute right-8 -bottom-16.25 left-[10%] -rotate-2 rounded-t-2xl bg-[#f4f2e9] p-6 text-[#11110f] max-sm:right-6 max-sm:left-6">
              <span className="mb-2 flex justify-between text-[9px] font-bold uppercase">
                Headline <span>64 / 80</span>
              </span>

              <div className="border-ink-2/15 rounded-lg border p-3 text-xs">
                Building VeriWorkly into a product ecosystem.
              </div>

              <span className="mt-4 mb-2 block text-[9px] font-bold uppercase">
                Featured product
              </span>

              <div className="border-ink-2/15 flex items-center gap-2 rounded-lg border p-3 text-xs">
                <span className="bg-accent h-6 w-8 rounded" aria-hidden="true" />
                <b>Portfolio Builder</b>
                <Check size={15} className="ml-auto" aria-hidden="true" />
              </div>

              <span className="bg-accent absolute right-[18%] bottom-[11%] grid size-8 place-items-center rounded-full text-white">
                <MousePointer2 size={15} aria-hidden="true" />
              </span>
            </div>
          </article>

          <article
            data-reveal
            className="bg-accent border-accent/25 text-accent-ink relative col-span-5 flex flex-col justify-between overflow-hidden rounded-3xl border p-8 transition-all! duration-500 hover:-translate-y-1.5 max-lg:col-auto max-lg:min-h-107.5"
          >
            <div className="border-accent-ink/25 self-end rounded-full border p-6">
              <Globe2 size={88} strokeWidth={1} aria-hidden="true" />
            </div>

            <div>
              <h3 className="text-[clamp(1.7rem,3vw,2.6rem)] leading-[0.95] tracking-[-0.055em]">
                A subdomain with your name on it
              </h3>

              <p className="text-accent-ink/70 mt-3 text-xs leading-7">
                Claim a clean address when publishing opens at launch.
              </p>

              <div className="border-accent-ink/25 bg-accent-ink/15 mt-5 inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-bold">
                <span className="size-1.75 rounded-full bg-[#50d672]" aria-hidden="true" />
                gautam.veriworkly.com
              </div>
            </div>
          </article>

          <article
            data-reveal
            className="hover:border-accent dark:bg-panel col-span-5 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#191916] p-8 transition-all! duration-500 hover:-translate-y-1.5 max-lg:col-auto max-lg:min-h-107.5"
          >
            <div>
              <Search size={20} aria-hidden="true" />

              <h3 className="mt-3 text-[clamp(1.7rem,3vw,2.6rem)] leading-[0.95] tracking-[-0.055em]">
                Control how the world sees you
              </h3>

              <p className="mt-3 text-xs leading-7 text-white/50">
                With Creator Pro, set the title and description that appear on search, social, and
                link previews.
              </p>
            </div>

            <div className="rotate-2 rounded-2xl bg-white p-5 text-[#11110f]">
              <span className="text-[10px] text-[#237b38]">gautam.veriworkly.com</span>

              <b className="text-accent mt-2 block text-base">Gautam Raj - Builder of VeriWorkly</b>

              <p className="mt-1 text-xs leading-6 text-[#11110f]/60">
                Portfolio builder, resume tools, publishing workflows, and product experiments.
              </p>
            </div>
          </article>

          <article
            data-reveal
            className="hover:border-accent dark:bg-panel col-span-7 flex items-end gap-3 overflow-hidden rounded-3xl border border-white/10 bg-[#191916] p-8 transition-all! duration-500 hover:-translate-y-1.5 max-lg:col-auto max-lg:min-h-130 max-sm:flex-wrap"
          >
            <div className="w-[35%] self-start max-sm:w-full">
              <Sparkles size={20} aria-hidden="true" />

              <h3 className="mt-3 text-[clamp(1.7rem,3vw,2.6rem)] leading-[0.95] tracking-[-0.055em]">
                Change the mood, not the content
              </h3>

              <p className="mt-3 text-xs leading-7 text-white/50">
                Move from technical Signal to editorial Atelier without rebuilding.
              </p>
            </div>

            {moodCards.map((card) => (
              <figure
                key={card.name}
                className={`group/mood flex h-3/4 w-[27%] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#f2efe5] shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition duration-500 hover:-translate-y-3 max-sm:h-64 max-sm:w-[calc(50%-0.5rem)] ${card.tilt}`}
              >
                <figcaption className="flex h-8 shrink-0 items-center gap-1.5 border-b border-black/10 bg-white px-3 text-[#11110f]">
                  <span className="size-2 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                  <span className="size-2 rounded-full bg-[#febc2e]" aria-hidden="true" />
                  <span className="size-2 rounded-full bg-[#28c840]" aria-hidden="true" />
                  <span className="ml-auto text-[9px] font-bold tracking-[0.12em] uppercase">
                    {card.name}
                  </span>
                </figcaption>

                <div className="relative flex-1 overflow-hidden">
                  <Image
                    fill
                    src={card.image}
                    alt={`${card.name} portfolio template`}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
                    className="object-cover object-left-top transition duration-700 group-hover/mood:scale-105"
                  />
                </div>
              </figure>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
};

export default FeatureGridSection;
