import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/temple/section";
import { site } from "@/data/content";
import { papers } from "@/data/papers";
import { jsonLd, pageGraph, pageMeta } from "@/lib/seo";

const description =
  "Papers from the Temple of Two in full: the abstract, the PDF and the DOI for each. None has been peer reviewed.";

export const Route = createFileRoute("/papers/")({
  component: PapersPage,
  head: () => ({
    ...pageMeta({ title: `Papers — ${site.name}`, description, path: "/papers" }),
    scripts: [
      jsonLd(
        pageGraph({
          type: "CollectionPage",
          path: "/papers",
          name: `Papers — ${site.name}`,
          description,
        }),
      ),
    ],
  }),
});

function PapersPage() {
  return (
    <div>
      <PageHero
        eyebrow="Papers"
        title="The papers, in full."
        lead="Each page holds the abstract and the PDF. None has been peer reviewed. The copy of record is the one behind the DOI."
        tone="rigor"
      />
      <Section className="pt-0">
        <ul className="divide-y divide-border border-y border-border">
          {papers.map((p) => (
            <li key={p.slug} className="py-8">
              <p className="font-mono text-xs text-muted">
                <time dateTime={p.date}>{p.date}</time> · {p.status}
              </p>
              <h2 className="mt-2 max-w-4xl text-2xl leading-snug">
                <Link
                  to="/papers/$slug"
                  params={{ slug: p.slug }}
                  className="text-ivory no-underline hover:text-wonder-glow"
                >
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-fg-soft">
                {p.authors.join(" and ")}
              </p>
              <p className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-rigor-bright">
                <a
                  href={p.pdf}
                  aria-label={`PDF: ${p.title}`}
                  className="no-underline hover:text-ivory"
                >
                  PDF
                </a>
                <a
                  href={`https://doi.org/${p.doi}`}
                  target="_blank"
                  rel="noreferrer"
                  className="no-underline hover:text-ivory"
                >
                  DOI {p.doi} ↗
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
