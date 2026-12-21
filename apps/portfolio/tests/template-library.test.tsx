import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// The template preview page renders on the server through the server-only template runtime.
vi.mock("server-only", () => ({}));

import AtelierTemplate from "@/template-library/atelier/AtelierTemplate";
import CipherTemplate from "@/template-library/cipher/CipherTemplate";
import NimbusTemplate from "@/template-library/nimbus/NimbusTemplate";
import SignalTemplate from "@/template-library/signal/SignalTemplate";
import { templatesRegistry } from "@/template-library/registry";
import { createDefaultPortfolio, demoPortfolio, portfolioSectionTypes } from "@/lib/portfolio";
import type { PortfolioProject } from "@/template-library/types";
import { templates } from "@/templates/catalog/templates";
import TemplateCatalog from "@/features/templates/components/TemplateCatalog";
import { createTemplateSchema } from "@/features/templates/lib/template-schemas";
import * as preview from "@/app/(platform)/templates/[id]/preview/page";
import * as detail from "@/app/(platform)/templates/[id]/page";

/**
 * CI cannot read the private template repo, so it builds against
 * scripts/mock-template-library.mjs, whose registry says "Mock". The content
 * assertions below only mean something against the real templates, so they
 * run locally (and anywhere the submodule is checked out) and skip on the mock.
 */
const IS_MOCK_LIBRARY = readFileSync(
  fileURLToPath(new URL("../template-library/registry.ts", import.meta.url)),
  "utf8",
).includes("Mock");

/**
 * Contract coverage for every template in the registry.
 *
 * `portfolio-contract.test.tsx` renders Signal and Atelier only, so Nimbus and
 * Cipher — the two *premium* templates — had no test rendering them at all.
 * The table below is asserted against `templatesRegistry` so a fifth template
 * cannot be added without either being covered here or failing this suite.
 */
const TEMPLATES = {
  signal: SignalTemplate,
  atelier: AtelierTemplate,
  nimbus: NimbusTemplate,
  cipher: CipherTemplate,
} as const;

const entries = Object.entries(TEMPLATES) as Array<
  [keyof typeof TEMPLATES, (typeof TEMPLATES)[keyof typeof TEMPLATES]]
>;

describe("template library — registry coverage", () => {
  it("exercises every template the registry exposes", () => {
    expect(Object.keys(TEMPLATES).sort()).toEqual(Object.keys(templatesRegistry).sort());
  });
});

describe.each(entries)("template: %s", (id, Template) => {
  it("renders the demo portfolio without throwing", () => {
    expect(() => renderToStaticMarkup(<Template project={demoPortfolio} />)).not.toThrow();
  });

  it("renders a default (mostly empty) portfolio without throwing", () => {
    expect(() =>
      renderToStaticMarkup(<Template project={createDefaultPortfolio()} />),
    ).not.toThrow();
  });

  it("survives a section whose items are entirely empty objects", () => {
    const content: PortfolioProject = {
      ...createDefaultPortfolio(),
      sections: [
        {
          id: "projects",
          type: "projects",
          title: "Projects",
          visible: true,
          items: [{}, {}, {}],
        },
      ],
    };
    expect(() => renderToStaticMarkup(<Template project={content} />)).not.toThrow();
  });

  it("does not emit a javascript: URL from a malicious item link", () => {
    const content: PortfolioProject = {
      ...createDefaultPortfolio(),
      socialLinks: [{ id: "x", label: "Bad", url: "javascript:alert(1)" }],
      sections: [
        {
          id: "projects",
          type: "projects",
          title: "Projects",
          visible: true,
          items: [{ id: "p", title: "Proj", summary: "s", link: "javascript:alert(1)" }],
        },
      ],
    };
    expect(renderToStaticMarkup(<Template project={content} />)).not.toContain("javascript:");
  });

  it("omits sections marked not visible", () => {
    const content = createDefaultPortfolio();
    content.sections = content.sections.map((section) => ({ ...section, visible: false }));
    const markup = renderToStaticMarkup(<Template project={content} />);
    for (const section of content.sections) {
      // `contact` is checked by the real-template suite below: the CI mock
      // renders it regardless of visibility.
      if (section.type === "contact") continue;
      expect(markup).not.toContain(`data-section="${section.type}"`);
    }
  });
});

/** Every section type, visible, with one item whose fields carry unique markers. */
function fullProject(): PortfolioProject {
  return {
    ...createDefaultPortfolio(),
    identity: {
      name: "Ada Quorum",
      headline: "Builds careful payment systems",
      bio: "BioMarker paragraph about the owner.",
      location: "Lisbon",
      email: "ada@example.com",
      availability: "Open to work",
      avatar: { id: "avatar", url: "https://cdn.example.com/ada.png" },
    },
    socialLinks: [{ id: "gh", label: "GitHub", url: "https://github.com/ada" }],
    sections: portfolioSectionTypes.map((type) => ({
      id: `sec-${type}`,
      type,
      title: `Title${type}`,
      subtitle: `Sub${type}`,
      visible: true,
      items:
        type === "contact"
          ? []
          : [
              {
                id: `${type}-1`,
                title: `Item${type}`,
                role: `Item${type}`,
                school: `Item${type}`,
                summary: `Body${type}`,
                score: "1520",
                level: "Fluent",
                coverImage: { id: "c", url: `https://cdn.example.com/${type}.png` },
              },
            ],
    })),
  };
}

describe.skipIf(IS_MOCK_LIBRARY)(
  "real templates: server-rendered content (skipped when template-library is the CI mock)",
  () => {
    describe.each(entries)("%s", (_id, Template) => {
      it("puts the name, every headline word, the bio and every visible section in the HTML", () => {
        const project = fullProject();
        const markup = renderToString(<Template project={project} />);
        expect(markup).toContain("Ada Quorum");
        for (const word of project.identity.headline.split(" ")) expect(markup).toContain(word);
        expect(markup).toContain("BioMarker paragraph about the owner.");
        for (const section of project.sections) {
          expect(markup, section.type).toContain(`Title${section.type}`);
          if (section.type !== "contact")
            expect(markup, section.type).toContain(`Body${section.type}`);
        }
      });

      it("renders the profile photo and the project cover", () => {
        const markup = renderToString(<Template project={fullProject()} />);
        expect(markup).toContain("https://cdn.example.com/ada.png");
        expect(markup).toContain("https://cdn.example.com/projects.png");
      });

      it("leaves hidden sections, including contact, out of the page", () => {
        const project = fullProject();
        project.sections = project.sections.map((s) => ({ ...s, visible: s.type === "projects" }));
        const markup = renderToString(<Template project={project} />);
        expect(markup).toContain("Titleprojects");
        for (const section of project.sections) {
          if (section.type === "projects") continue;
          expect(markup, section.type).not.toContain(`Title${section.type}`);
          expect(markup, section.type).not.toContain(`Body${section.type}`);
        }
        expect(markup).not.toContain('data-section="contact"');
        expect(markup).not.toContain("Subcontact");
      });

      // S1: a hidden contact section means no way to email the owner anywhere on the page.
      it("offers no mailto link when contact is hidden", () => {
        const project = fullProject();
        project.sections = project.sections.map((s) => ({ ...s, visible: s.type !== "contact" }));
        const markup = renderToString(<Template project={project} />);
        expect(markup).not.toContain("mailto:");
      });

      // Volunteer roles imported from a profile carry startDate/endDate, not `date`.
      it("shows a volunteer role's period when it has no date", () => {
        const project = fullProject();
        project.sections = [
          {
            id: "v",
            type: "volunteer",
            title: "Volunteering",
            visible: true,
            items: [{ id: "v1", title: "Mentor", startDate: "2019", endDate: "2021" }],
          },
        ];
        const markup = renderToString(<Template project={project} />);
        expect(markup).toContain("2019");
        expect(markup).toContain("2021");
      });

      it("shows the contact section's own title and subtitle when it is on", () => {
        const markup = renderToString(<Template project={fullProject()} />);
        expect(markup).toContain("Titlecontact");
        expect(markup).toContain("Subcontact");
        expect(markup).toContain("mailto:ada@example.com");
      });

      it("shows an edited imported item, not the stale imported copy (P-028)", () => {
        const project = fullProject();
        project.sections = [
          {
            id: "p",
            type: "projects",
            title: "Work",
            visible: true,
            // An import writes both keys; the editor then changes `title` and `summary`.
            items: [
              {
                id: "p1",
                name: "ImportedName",
                title: "EditedName",
                description: "ImportedBody",
                summary: "EditedBody",
              },
            ],
          },
        ];
        const markup = renderToString(<Template project={project} />);
        expect(markup).toContain("EditedName");
        expect(markup).toContain("EditedBody");
        expect(markup).not.toContain("ImportedName");
        expect(markup).not.toContain("ImportedBody");
      });

      it("prints a test score as entered and invents nothing", () => {
        const markup = renderToString(<Template project={fullProject()} />);
        expect(markup).toContain("1520");
        for (const invented of [
          "Product Engineering",
          "compiler-optimized",
          "Obsession",
          "Built with React",
          "Subscribe to Technical Logs",
          "Grade ",
          "Let&#x27;s build",
          "Open for the next useful idea",
          ">Developer<",
        ]) {
          expect(markup, invented).not.toContain(invented);
        }
      });
    });
  },
);

/**
 * Regressions for TEMPLATE-AUDIT.md §1 — Signal used to supply real-sounding
 * institutions and dates as *fallbacks*, so a blank field published a
 * credential the portfolio owner never entered.
 */
describe("Signal — no fabricated credentials (audit §1)", () => {
  const FABRICATED = [
    "Stanford University",
    "Master of Science",
    "Synthetix Labs",
    "Synthetix Corp",
    "Staff Systems Engineer",
    "SIGGRAPH Academy",
    "SIGGRAPH Journal",
    "US Patent Office",
    "Code For All",
    "Type League",
    "Vertex Systems",
    "Algorithmic Typography Shaders",
    "Layout Stacking System Patent",
    "WebGL Engine Architecture",
    "Class of 2022",
  ];

  function emptySectioned(): PortfolioProject {
    // Every section type Signal renders, each holding one item with no fields
    // set — precisely the shape that used to trigger the invented fallbacks.
    const types = [
      "projects",
      "experience",
      "education",
      "services",
      "skills",
      "certifications",
      "languages",
      "interests",
      "publications",
      "patents",
      "testScores",
      "achievements",
      "volunteer",
      "writing",
      "testimonials",
      "awards",
    ];
    return {
      ...createDefaultPortfolio(),
      sections: types.map((type) => ({
        id: type,
        type,
        title: type,
        visible: true,
        items: [{ id: `${type}-1` }],
      })),
    };
  }

  it("renders no invented institution, employer, or title for blank fields", () => {
    const markup = renderToStaticMarkup(<SignalTemplate project={emptySectioned()} />);
    for (const value of FABRICATED) {
      expect(markup).not.toContain(value);
    }
  });

  it("does not invent a perfect test score or letter grade", () => {
    const markup = renderToStaticMarkup(<SignalTemplate project={emptySectioned()} />);
    expect(markup).not.toContain("100/100");
    expect(markup).not.toContain("Grade A+");
  });

  it("does not invent a five-star rating on an unrated testimonial", () => {
    const markup = renderToStaticMarkup(<SignalTemplate project={emptySectioned()} />);
    expect(markup).not.toContain("★★★★★");
  });

  it("still renders real values when they are supplied", () => {
    const content: PortfolioProject = {
      ...createDefaultPortfolio(),
      sections: [
        {
          id: "education",
          type: "education",
          title: "Education",
          visible: true,
          items: [{ id: "e1", school: "Real University", degree: "BSc", field: "Physics" }],
        },
      ],
    };
    const markup = renderToStaticMarkup(<SignalTemplate project={content} />);
    expect(markup).toContain("Real University");
    expect(markup).toContain("BSc in Physics");
  });
});

/** Regression for audit §7 — `0{index + 1}` rendered "010" at the tenth item. */
describe("index labels pad correctly past nine items (audit §7)", () => {
  function withProjects(count: number): PortfolioProject {
    return {
      ...createDefaultPortfolio(),
      sections: [
        {
          id: "projects",
          type: "projects",
          title: "Projects",
          visible: true,
          items: Array.from({ length: count }, (_, i) => ({
            id: `p${i}`,
            title: `Project ${i + 1}`,
            summary: "Summary.",
          })),
        },
      ],
    };
  }

  it("Signal renders 10 and 11, never 010 or 011", () => {
    const markup = renderToStaticMarkup(<SignalTemplate project={withProjects(11)} />);
    expect(markup).toContain(">10<");
    expect(markup).toContain(">11<");
    expect(markup).not.toContain(">010<");
    expect(markup).not.toContain(">011<");
  });

  it("Atelier renders 10, never 010", () => {
    const content = withProjects(11);
    content.sections.push({
      id: "services",
      type: "services",
      title: "Services",
      visible: true,
      items: Array.from({ length: 11 }, (_, i) => ({ id: `s${i}`, name: `Service ${i + 1}` })),
    });
    const markup = renderToStaticMarkup(<AtelierTemplate project={content} />);
    expect(markup).not.toContain(">010<");
  });
});

/** Regression for audit §5 — the hero's second CTA pointed at a nonexistent #work. */
describe("Signal hero CTA targets a real anchor (audit §5)", () => {
  it("links to the actual projects section id", () => {
    const content = createDefaultPortfolio();
    const projects = content.sections.find((s) => s.type === "projects");
    expect(projects).toBeDefined();
    const markup = renderToStaticMarkup(<SignalTemplate project={content} />);
    expect(markup).not.toContain('href="#work"');
    expect(markup).toContain(`href="#${projects!.id}"`);
  });

  it("omits the CTA entirely when there is no visible projects section", () => {
    const content = createDefaultPortfolio();
    content.sections = content.sections.filter((s) => s.type !== "projects");
    const markup = renderToStaticMarkup(<SignalTemplate project={content} />);
    expect(markup).not.toContain("Explore work");
  });
});

/** Regression for audit §4 — fonts must not be fetched from a third party. */
describe("templates do not reference remote font CDNs (audit §4)", () => {
  it.each(entries)("%s emits no fonts.googleapis.com reference", (_id, Template) => {
    const markup = renderToStaticMarkup(<Template project={demoPortfolio} />);
    expect(markup).not.toContain("fonts.googleapis.com");
    expect(markup).not.toContain("fonts.gstatic.com");
  });
});

describe("template gallery (P-061, P-079)", () => {
  it("marks Nimbus and Cipher as Creator Pro and sends every template to the editor", async () => {
    const html = renderToStaticMarkup(<TemplateCatalog templates={templates} />);

    expect(html.match(/>Creator Pro</g)).toHaveLength(
      templates.filter((template) => template.isPremium).length,
    );
    for (const template of templates) expect(html).toContain(`/editor?template=${template.id}`);
    expect(html).not.toContain('href="/dashboard"');
  });

  it("opens every full page preview in a new tab, so the gallery stays open", () => {
    const html = renderToStaticMarkup(<TemplateCatalog templates={templates} />);
    const previewLinks = html.match(/<a[^>]*href="\/templates\/[^"/]+\/preview"[^>]*>/g) ?? [];

    // The frame's "Full page" chip and the "Open full page preview" button, per template.
    expect(previewLinks).toHaveLength(templates.length * 2);
    for (const link of previewLinks) {
      expect(link).toContain('target="_blank"');
      expect(link).toContain('rel="noopener noreferrer"');
    }
  });

  it("offers free templates at 0 and premium ones as the Creator Pro plan, not a made-up price", async () => {
    for (const template of templates) {
      const schema = createTemplateSchema(template, "https://portfolio.test");

      if (template.isPremium) {
        // Out of stock while checkout is closed (PAYMENTS_BLOCKED).
        expect(schema.offers).toMatchObject({
          name: "Creator Pro, monthly",
          price: "9.99",
          availability: "https://schema.org/OutOfStock",
        });
        expect(schema.description).toContain("Included with Creator Pro");
      } else {
        expect(schema.offers).toMatchObject({ price: "0" });
      }
    }
  });

  it("keeps the demo preview out of search and gives every template a real share image", async () => {
    for (const template of templates) {
      const params = { params: Promise.resolve({ id: template.id }) };
      const previewMeta = await preview.generateMetadata(params);
      const detailMeta = await detail.generateMetadata(params);

      expect(previewMeta.robots).toEqual({ index: false, follow: true });
      const image = JSON.stringify(detailMeta.openGraph?.images);
      if (template.isPremium) expect(image).toContain(`/api/template/${template.id}/og"`);
      else expect(image).toContain(`/og/templates/${template.id}-template-page-og.png`);
    }

    const html = renderToStaticMarkup(
      await preview.default({ params: Promise.resolve({ id: "signal" }) }),
    );
    expect(html).toContain("Demo content.");
    // Server-rendered: the sample is in the HTML, not filled in by JavaScript later.
    expect(html).toContain(demoPortfolio.identity.name);
  });
});
