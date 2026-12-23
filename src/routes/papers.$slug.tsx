import type { ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Eyebrow, Section } from "@/components/temple/section";
import { site } from "@/data/content";
import { getPaper, type Paper } from "@/data/papers";
import { absolute, jsonLd, pageMeta, paperGraph } from "@/lib/seo";

export const Route = createFileRoute("/papers/$slug")({
  component: PaperPage,
  loader: ({ params }) => {
    const paper = getPaper(params.slug);
    if (!paper) throw notFound();
    return { paper };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.paper;
    if (!p) return {};
    return {
      ...pageMeta({
        title: `${p.title} — ${site.name}`,
        description: `${p.status}, not peer reviewed. ${excerpt(p.abstract[0])}`,
        path: `/papers/${p.slug}`,
        type: "article",
      }),
      scripts: [jsonLd(paperGraph(p))],
    };
  },
});

function excerpt(text: string) {
  if (text.length <= 200) return text;
  return `${text.slice(0, text.lastIndexOf(" ", 200))}…`;
}

/**
 * The tags Google Scholar reads. They are rendered here, not in `head()`,
 * because the router keeps only one meta tag per name and Scholar wants one
 * citation_author per author: a co-author would vanish without an error.
 * React moves these into <head> itself. scripts/postbuild.mjs checks them.
 */
function CitationMeta({ paper: p }: { paper: Paper }) {
  return (
    <>
      <meta name="citation_title" content={p.title} />
      {(p.citationAuthors ?? p.authors).map((name) => (
        <meta key={name} name="citation_author" content={name} />
      ))}
      <meta
        name="citation_publication_date"
        content={p.date.replaceAll("-", "/")}
      />
      <meta name="citation_doi" content={p.doi} />
      <meta name="citation_pdf_url" content={absolute(p.pdf)} />
    </>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-sm leading-relaxed text-fg-soft [overflow-wrap:anywhere]">
        {children}
      </dd>
    </div>
  );
}

const linkClass =
  "font-mono text-sm text-rigor-bright no-underline hover:text-ivory";

function PaperPage() {
  const { paper: p } = Route.useLoaderData();
  const byline = p.authors.join(" and ");
  const doiUrl = `https://doi.org/${p.doi}`;

  return (
    <article>
      <CitationMeta paper={p} />
      <Section narrow className="pb-6 pt-10 sm:pb-8 sm:pt-12 md:pb-8 md:pt-12">
        <Link
          to="/papers"
          className="font-mono text-xs text-muted no-underline hover:text-ivory"
        >
          ← Papers
        </Link>
        <h1 className="mt-5 text-3xl leading-[1.15] text-ivory sm:text-4xl">
          {p.title}
        </h1>
        {p.subtitle && (
          <p className="mt-3 font-serif text-xl leading-snug text-fg-soft">
            {p.subtitle}
          </p>
        )}
        <p className="mt-4 text-lg text-fg-soft">{byline}</p>
        <p className="mt-1 text-sm text-muted">
          {p.status}, not peer reviewed ·{" "}
          <time dateTime={p.date}>{p.date}</time>
        </p>
        <p className="mt-5">
          <a
            href={p.pdf}
            className="inline-block rounded-md bg-ivory px-4 py-2 font-sans text-sm font-medium text-void no-underline hover:bg-wonder-glow"
          >
            Read the PDF ({p.pages} pages)
          </a>
        </p>
      </Section>

      <Section narrow className="py-0 sm:py-0 md:py-0">
        <h2 className="text-2xl">Abstract</h2>
        <div className="prose-temple mt-3 space-y-4 text-fg-soft">
          {p.abstract.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>

      <Section narrow className="pt-12 sm:pt-12 md:pt-12">
        <Eyebrow tone="rigor">About this copy</Eyebrow>
        <dl className="mt-4 divide-y divide-border border-y border-border">
          <Row label="Archived copy">
            <a
              href={doiUrl}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              {doiUrl} ↗
            </a>
          </Row>
          <Row label="Cite as">
            {byline} ({p.date.slice(0, 4)}). <cite>{p.title}</cite>. Zenodo.{" "}
            {doiUrl}
          </Row>
          {p.version && <Row label="Version">{p.version}</Row>}
          {p.license && (
            <Row label="License">
              {p.license}
              {p.licenseNote && `. ${p.licenseNote}.`}
            </Row>
          )}
          <Row label="Code and data">
            <a
              href={`https://${p.repo}`}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              {p.repo} ↗
            </a>
          </Row>
        </dl>
      </Section>
    </article>
  );
}
