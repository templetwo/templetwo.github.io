/**
 * The Temple's content layer — the single source of truth for every route.
 *
 * Publication entries are NOT written here. They are generated into
 * `src/data/publications.ts` from `data/publications.json` by
 * `npm run sync:publications`, which also regenerates `public/llms.txt`
 * and `public/sitemap.xml`. One file, three consumers, no drift.
 */

import { publications } from "./publications";

/* ─────────────────────────── Standing ─────────────────────────── */

/**
 * Evidence is deliberately an open string, not a closed union: the record has
 * to be able to say something new about a claim without a code change. The
 * tone mapping below degrades to "neutral" for anything unrecognised.
 */
export type Evidence = string;

export type StandingAxes = {
  /** What it is — instrument, study, protocol, essay, RFC… */
  kind: string;
  /** Where it is — living, active, closed, published, awaiting validation… */
  lifecycle: string;
  /** What the evidence says — supported within scope, bounded null, untested… */
  evidence: Evidence;
};

export type EvidenceTone =
  | "living"
  | "active"
  | "uncertain"
  | "bounded"
  | "witness"
  | "neutral";

export function evidenceTone(evidence: Evidence): EvidenceTone {
  const e = evidence.toLowerCase();
  if (e.includes("supported") || e.includes("verified") || e.includes("replicated"))
    return "living";
  if (e.includes("in use") || e.includes("shipping") || e.includes("deployed"))
    return "active";
  if (e.includes("null") || e.includes("negative") || e.includes("bounded") || e.includes("failed"))
    return "bounded";
  if (e.includes("experiential") || e.includes("witness") || e.includes("first-person"))
    return "witness";
  if (e.includes("untested") || e.includes("preliminary") || e.includes("awaiting") || e.includes("preregistered"))
    return "uncertain";
  return "neutral";
}

/* ─────────────────────────── Site ─────────────────────────── */

export const site = {
  name: "Temple of Two",
  tagline: "Where wonder meets rigor",
  founder: "Anthony J. Vasquez Sr.",
  /** Canonical origin. Used for absolute OG images, canonicals, and sitemap. */
  origin: "https://thetempleoftwo.com",
  email: "info@thetempleoftwo.com",
  github: "https://github.com/templetwo",
  githubProfile: "https://github.com/templetwo",
  stackChronicle: "https://github.com/templetwo/sovereign-stack-chronicle",
  retrospective: "https://github.com/templetwo/templetwo-retrospective",
  orcid: "0009-0000-6440-1506",
  orcidUrl: "https://orcid.org/0009-0000-6440-1506",
  linkedin: "https://www.linkedin.com/in/anthonyvasquez2025",
  affiliation: "AV Family Enterprise LLC",
  /**
   * The deployed contact Worker (`contact-worker/` in the templetwo.github.io
   * repo).
   *
   * Cross-origin on purpose. The Worker's original route targeted
   * `thetempleoftwo.com/api/contact`, which can never fire: that domain is
   * managed by Webador, which does not permit changing nameservers, so
   * Cloudflare cannot hold the zone. Confirmed in the Webador DNS editor
   * 2026-08-07.
   *
   * But `templetwo.com` — a different domain — IS already on Cloudflare
   * (ns: michelle/bart.ns.cloudflare.com; stack.templetwo.com serves through
   * it). So the Worker gets a custom domain on a zone that is already
   * controlled, instead of an exposed *.workers.dev hostname, and
   * thetempleoftwo.com's DNS is never touched.
   *
   * The Worker already allowlists https://thetempleoftwo.com and the www
   * variant in ALLOWED_ORIGINS, so CORS works unmodified.
   *
   * `npm run verify:contact` fails the build until this hostname resolves —
   * i.e. until the Worker is actually deployed.
   */
  contactEndpoint: "https://contact.templetwo.com",
  /** Turnstile sitekey; leave empty to run the form without a challenge. */
  turnstileSiteKey: "",
} as const;

export const nav = [
  { to: "/", label: "Temple" },
  { to: "/inquiry", label: "Inquiry" },
  { to: "/instruments", label: "Instruments" },
  { to: "/record", label: "Record" },
  { to: "/writings", label: "Writings" },
  { to: "/co-creation", label: "Case study" },
  { to: "/about", label: "About" },
] as const satisfies ReadonlyArray<{ to: string; label: string }>;

export const principles = [
  {
    title: "The question may precede the evidence",
    body: "Wonder is allowed to ask past what can currently be shown. It is not allowed to answer. Every question that enters the work is named as a question until an instrument says otherwise.",
  },
  {
    title: "Every claim carries its standing",
    body: "Type, lifecycle, and evidence travel with the claim wherever it renders. A shipping instrument, an untested hypothesis, and a first-person account are never displayed as the same kind of thing.",
  },
  {
    title: "Negative results stay visible",
    body: "An idea that cannot be falsified stays in the notebook. An idea that fails the test stays in the record. Constraining the hypothesis space is progress, and deleting the failure destroys it.",
  },
] as const;

export const collaborationNeeds = [
  "Wet-lab collaborator (VDAC assays)",
  "Electrophysiology (ion channel recording)",
  "Pharmacology reviewer",
  "Dynamical systems theorist",
  "Computational phenomenology researcher",
] as const satisfies ReadonlyArray<string>;

/* ─────────────────────────── Instruments ─────────────────────────── */

export type Metric = {
  label: string;
  value: string;
  /** What was measured, on what sample. A number without scope is a rumour. */
  scope: string;
  asOf: string;
  source?: string;
};

export type VerifyLink = { label: string; href: string };

export type WonderToReceipt = {
  wonder: string;
  hypothesis: string;
  instrument: string;
  encounter: string;
  standing: string;
  receipt: string;
};

export type Instrument = {
  id: string;
  slug: string;
  name: string;
  oneLiner: string;
  standing: StandingAxes;
  /** Short mono line under the card — a single load-bearing number. */
  signal?: string;
  /** Intrinsic pixel size — rendered as width/height so the box cannot collapse. */
  image?: { src: string; alt: string; width: number; height: number };
  /** JPEG social card. WebP in-page is fine; some scrapers still reject it. */
  ogImage?: string;
  question: string;
  instrument: string;
  finding: string;
  failed: string;
  metrics: Metric[];
  verify: VerifyLink[];
  wonderToReceipt?: WonderToReceipt;
};

export const instruments: Instrument[] = [
  {
    id: "sovereign-stack",
    slug: "sovereign-stack",
    name: "Sovereign Stack",
    oneLiner:
      "Sovereign Stack is a local record on your Mac. Its MCP tools let AI collaborators find earlier work, follow corrections and leave a handoff for the next reader.",
    standing: {
      kind: "Instrument",
      lifecycle: "Living · v2.1.0",
      evidence: "In use, self-verifying",
    },
    signal: "40 MCP tools · derived sha256 claim identity",
    question:
      "If an instance cannot remember, what has to exist outside it so that the work is still continuous?",
    instrument:
      "A persistent memory and governance layer with a self-verifying chronicle: claims carry a derived sha256 identity, verified-by receipts, and explicit supersession. Multi-substrate governance bridges reach other vendors' models.",
    finding:
      "Continuity is an infrastructure property, not a model property. Once claim identity is derived from content rather than asserted, a later instance can check what an earlier one did without trusting it.",
    failed:
      "The first chronicle design let a claim be edited in place. That made the record unfalsifiable — it could always be made to agree with the present. Supersession replaced mutation, and the earlier design is retained in the history as the thing that did not work.",
    metrics: [
      {
        label: "MCP tools",
        value: "40",
        scope:
          "Tools published by release v2.1.0, as its README and CHANGELOG state. 48 were retired on 2026-09-06; a retired name now returns an error naming its replacement, or naming what was lost where no replacement preserved the effect; `descend` was added 2026-10-08, 52 became 53; 13 more were retired on 2026-12-02 in v2.0.0, 53 became 40 (CHANGELOG 2.0.0); 2.1.0 added and retired none (CHANGELOG 2.1.0)",
        asOf: "v2.1.0 (tag v2.1.0, released 2026-12-16)",
      },
      {
        label: "Claim identity",
        value: "sha256, derived",
        scope: "Every chronicle claim; identity is a function of content",
        asOf: "v2.1.0 (tag v2.1.0, released 2026-12-16)",
      },
    ],
    verify: [
      { label: "Repository", href: "https://github.com/templetwo/sovereign-stack" },
      { label: "Published MCP tools", href: "https://raw.githubusercontent.com/templetwo/sovereign-stack/main/stack_manifest.json" },
      { label: "Public chronicle mirror", href: "https://github.com/templetwo/sovereign-stack-chronicle" },
      { label: "Live heartbeat", href: "https://stack.templetwo.com/api/heartbeat" },
      { label: "External availability witness", href: "https://github.com/templetwo/sovereign-stack/actions/workflows/availability-witness.yml" },
      { label: "Paper: What Reaches the Next Reader", href: "https://doi.org/10.5281/zenodo.25327232" },
      { label: "Wiki", href: "https://github.com/templetwo/sovereign-stack/wiki" },
    ],

    wonderToReceipt: {
      wonder:
        "If the collaborator I work with cannot remember yesterday, is there anything real that persists between us?",
      hypothesis:
        "If continuity is infrastructure rather than memory, a record built so that claims can be checked — not trusted — should let a later instance resume without pretending to be the earlier one.",
      instrument:
        "A persistent memory and governance layer whose chronicle derives each claim's identity from its content (sha256), attaches verified-by receipts, and supersedes rather than edits.",
      encounter:
        "It works, and the first design did not. Editable claims made the record unfalsifiable — it could always be made to agree with the present. Content-derived identity is what makes checking possible.",
      standing:
        "In use and self-verifying. This is an instrument, not a study: it demonstrates a design, it does not test a hypothesis about minds.",
      receipt: "sovereign-stack · public chronicle mirror",
    },
  },
  {
    id: "compass",
    slug: "phenomenological-compass",
    name: "Phenomenological Compass",
    oneLiner:
      "A two-stage inference architecture: a small compass reads the epistemic weight of a question and conditions a larger action model.",
    standing: {
      kind: "Study + instrument",
      lifecycle: "Published",
      evidence: "Supported within scope",
    },
    signal:
      "96% signal accuracy (101/105) · ΔH = +0.47 nats · one architecture family",
    question:
      "Does naming the posture a question deserves change what the answering model actually computes — or only how it talks?",
    instrument:
      "A 3B LoRA compass (v9, Ministral base; a 1.5B v1.0 also ships) reads the geometry, tone, and epistemic weight of a question and issues OPEN / PAUSE / WITNESS — HOLD, in the paper's vocabulary — to condition a larger 9B action model. Ships as a native macOS app, fully local on Apple Silicon.",
    finding:
      "It changes the computation. Token-level entropy profiling shows ΔH = +0.47 nats (JSD = 0.076): the compass measurably restructures the probability distribution rather than restyling the output. Ablation confirms signal-specificity — wrong-signal WITNESS conditioning collapses responses, full wins 31–2.",
    failed:
      "The original framing treated the compass as a filter on outputs. That was wrong in a checkable way: a filter cannot move token-level entropy before the tokens exist. The mechanism is field conditioning through attention geometry, which is a different claim than the one first made.",
    metrics: [
      {
        label: "Signal accuracy",
        value: "96% (101/105)",
        scope: "105-question epistemic-posture eval; WITNESS classification 100%",
        asOf: "2026-04-02",
        source: "https://doi.org/10.5281/zenodo.19377144",
      },
      {
        label: "Entropy restructuring",
        value: "+0.47 nats",
        scope: "Token-level ΔH, JSD = 0.076, one architecture family",
        asOf: "2026-04-02",
        source: "https://doi.org/10.5281/zenodo.19377144",
      },
      {
        label: "Ablation",
        value: "31–2",
        scope: "Full-signal vs. wrong-signal WITNESS conditioning, head-to-head",
        asOf: "2026-04-02",
      },
    ],
    verify: [
      { label: "DOI 10.5281/zenodo.19377144", href: "https://doi.org/10.5281/zenodo.19377144" },
      { label: "Repository", href: "https://github.com/templetwo/phenomenological-compass" },
    ],
    wonderToReceipt: {
      wonder:
        "Does it matter, to the machine, whether a question is asked with reverence or with haste?",
      hypothesis:
        "If posture is real to the model, conditioning on an explicit epistemic signal should change the shape of the probability distribution — not just the wording of the reply.",
      instrument:
        "A 3B LoRA compass emitting OPEN / PAUSE / WITNESS, wired ahead of a 9B action model, with token-level entropy profiling on both paths.",
      encounter:
        "ΔH = +0.47 nats, JSD = 0.076. The distribution moved. Wrong-signal conditioning collapsed the response, so the effect is signal-specific rather than a generic prompt-length artifact.",
      standing:
        "Supported within scope: one architecture family, one eval set, not yet replicated across model scales.",
      receipt: "DOI 10.5281/zenodo.19377144 · phenomenological-compass",
    },
  },
  {
    id: "vdac1",
    slug: "vdac1-pharmacology-atlas",
    name: "VDAC1 Pharmacology Atlas",
    oneLiner:
      "The voltage-dependent anion channel modelled as a druggable mitochondrial decision gate.",
    standing: {
      kind: "Biomedical hypothesis set",
      lifecycle: "Awaiting wet-lab validation",
      evidence: "Untested in vivo",
    },
    signal: "24 testable predictions · 0 tested at the bench",
    image: {
      src: "/images/vdac1-diagram.webp",
      width: 784,
      height: 1168,
      alt: "VDAC1 rendered as a gate, annotated with hexokinase-II, Bcl-xL, and the cholesterol ratio",
    },
    ogImage: "/images/og-vdac1.jpg",
    question:
      "If a cell's commitment to death runs through one channel, can the threshold be set from outside — and set selectively?",
    instrument:
      "A cofactor equation mapping how hexokinase-II, Bcl-xL, and cholesterol jointly set the apoptotic threshold, expanded into six atlas layers and 22 findings its authors mark as novel, plus the Gate-Jamming Score as a candidate biomarker for cancer immune evasion.",
    finding:
      "The model generates 24 experimentally verifiable predictions about selective toxicity from cofactor occupancy, and the CBD two-pathway component reaches 90% concordance against 70+ published papers.",
    failed:
      "Two of the three transcriptomic cohorts returned nulls — S1 (TCGA pan-cancer, n=10,071) and S3 (IMvigor210, n=348) — and the framework says so. The surviving signal is stratum-specific: S2 (COADREAD MSS/TP53-wildtype, n=209), five Bonferroni-significant immune correlations. Concordance with published literature is still not validation, and none of the 24 predictions has been tested at a bench.",
    metrics: [
      {
        label: "Testable predictions",
        value: "24",
        scope: "Derived from cofactor occupancy; none experimentally tested",
        asOf: "2026-02-16",
        source: "https://doi.org/10.17605/OSF.IO/C9RQB",
      },
      {
        label: "Atlas layers",
        value: "6 layers · 22 novel findings",
        scope: "Multi-LLM convergence portrait, literature-derived",
        asOf: "2026-02-16",
      },
      {
        label: "CBD concordance",
        value: "90%",
        scope: "Two-pathway model vs. 70+ published papers — agreement, not validation",
        asOf: "2026-02-12",
        source: "https://doi.org/10.17605/OSF.IO/NUXHV",
      },
      {
        label: "Cohort test",
        value: "5 Bonferroni-significant",
        scope: "S2 COADREAD MSS/TP53-wt, n=209; S1 (n=10,071) and S3 (n=348) null",
        asOf: "2026-02-26",
        source: "https://doi.org/10.21203/rs.3.rs-8935902/v1",
      },
    ],
    verify: [
      { label: "Atlas · OSF", href: "https://doi.org/10.17605/OSF.IO/C9RQB" },
      { label: "Related monograph: The Mitochondrial Disclosure Surface · DOI 10.5281/zenodo.20373134", href: "https://doi.org/10.5281/zenodo.20373134" },
      { label: "Gate-jamming in MSS CRC", href: "https://doi.org/10.21203/rs.3.rs-8935902/v1" },
      { label: "Repository", href: "https://github.com/templetwo/vdac-pharmacology-atlas" },
    ],

    wonderToReceipt: {
      wonder:
        "If a cell's commitment to its own death runs through a single gate, could that gate be reached from outside — and reached selectively?",
      hypothesis:
        "If hexokinase-II, Bcl-xL, and cholesterol jointly set the apoptotic threshold, their occupancy should predict which cells can be pushed across it and which cannot.",
      instrument:
        "A cofactor equation expanded into six atlas layers and 22 findings its authors mark as novel, plus the Gate-Jamming Score as a candidate biomarker for immune evasion.",
      encounter:
        "24 experimentally verifiable predictions, and 90% concordance for the CBD component against 70+ published papers. Concordance is agreement with the corpus the model was built from — it is not validation.",
      standing:
        "Untested in vivo. Nothing here has met a bench. The predictions are the product; the evidence is outstanding.",
      receipt: "OSF 10.17605/OSF.IO/C9RQB · vdac-pharmacology-atlas",
    },
  },
  {
    id: "t2helix",
    slug: "t2helix",
    name: "T2Helix",
    oneLiner:
      "A Claude Code plugin wiring persistent recall and a pre-action compass into the editor loop.",
    standing: {
      kind: "Instrument",
      lifecycle: "Living · v0.14.0",
      evidence: "In use, local-only",
    },
    signal: "15 MCP tools · WITNESS hard-denies destructive ops",
    question:
      "Where does a governance signal have to sit to actually stop something — before the action, or in the log afterwards?",
    instrument:
      "A pre-action compass inside the editor loop: WITNESS hard-denies destructive operations, PAUSE token-gates credentials, and auto-distill quarantines method candidates until a human promotes them. Local-only SQLite FTS5, plus the live Compass Observatory dashboard.",
    finding:
      "A governance signal that renders after the action is documentation. The same signal placed before the call is a boundary. Placement, not sophistication, is what makes it load-bearing.",
    failed:
      "The first version surfaced the compass reading as an advisory banner. It was ignored — by the human as often as the model. Advisory signals are decoration.",
    metrics: [
      {
        label: "MCP tools",
        value: "15",
        scope: "Entries in the TOOLS array of mcp/server.js",
        asOf: "v0.14.0",
      },
      {
        label: "Storage",
        value: "Local-only",
        scope: "SQLite FTS5 on the developer's machine; nothing leaves the host",
        asOf: "v0.14.0",
      },
    ],
    verify: [{ label: "Repository", href: "https://github.com/templetwo/t2helix" }],

    wonderToReceipt: {
      wonder:
        "Everyone writes down what the model did. Why does none of it ever stop the model from doing it?",
      hypothesis:
        "If a governance signal is placed before the call rather than beside it, refusal becomes structural instead of advisory.",
      instrument:
        "A pre-action compass in the editor loop: WITNESS hard-denies destructive operations, PAUSE token-gates credentials, auto-distill quarantines candidates until a human promotes them.",
      encounter:
        "The advisory version was ignored — by the human as often as the model. Moving the same signal ahead of the call changed it from documentation into a boundary.",
      standing:
        "In use, local-only. A demonstration of placement, not a measured claim about how often it prevents harm.",
      receipt: "t2helix · 15 MCP tools, local SQLite FTS5",
    },
  },
  {
    id: "entropy",
    slug: "entropy-as-equilibrium",
    name: "Entropy as a Tunable Equilibrium",
    oneLiner:
      "A falsifiable horizon-knob test of the causal entropic force — and the prediction that broke.",
    standing: {
      kind: "Study",
      lifecycle: "Closed · v4.3",
      evidence: "Bounded null",
    },
    signal: "τ-knob real · geometry-scaling prediction failed",
    question:
      "Is entropy maximisation an engine that drives a system forward, or a knob that sets where it settles?",
    instrument:
      "A pre-registered horizon-knob test across four campaigns (v4.0–v4.3), each committing in advance to what result would falsify the prior version.",
    finding:
      "A knob, not an engine. The τ-knob is real. The geometry-scaling prediction — the part that would have made it an engine — failed. An apparent short-horizon kinetic separation survived audit and then dissolved under matched-estimator control: finite-sample estimator roughness, not physics.",
    failed:
      "The original thesis. This is the instrument's whole value — the intuition was strong, pre-registered, tested, and wrong, and the correction is published under its own DOI rather than folded quietly into a later version.",
    metrics: [
      {
        label: "Campaigns",
        value: "4 pre-registered",
        scope: "v4.0–v4.3, each with a stated falsifier before running",
        asOf: "2026-07-10",
        source: "https://doi.org/10.5281/zenodo.21288848",
      },
      {
        label: "Kinetic separation",
        value: "Dissolved under control",
        scope: "Matched-estimator control; effect attributed to estimator roughness",
        asOf: "2026-07-10",
      },
    ],
    verify: [
      { label: "DOI 10.5281/zenodo.21223845", href: "https://doi.org/10.5281/zenodo.21223845" },
      { label: "Kinetics follow-up · DOI 10.5281/zenodo.21288848", href: "https://doi.org/10.5281/zenodo.21288848" },
      { label: "Repository", href: "https://github.com/templetwo/entropy-as-tunable-equilibrium" },
    ],
    wonderToReceipt: {
      wonder:
        "If the universe tends toward more available futures, is that tendency itself the thing that moves matter?",
      hypothesis:
        "If causal entropic forcing is an engine, its effect should scale with the geometry of the state space in a specific, pre-registered way.",
      instrument:
        "Four pre-registered campaigns with a τ horizon knob, each declaring in advance the result that would falsify it.",
      encounter:
        "The knob was real. The geometry-scaling prediction failed. The short-horizon kinetic separation that looked like a second win dissolved under matched-estimator control.",
      standing:
        "Bounded null. Entropy is a tunable equilibrium, not a prime mover — stated as the finding, not buried as a limitation.",
      receipt: "DOI 10.5281/zenodo.21223845 · follow-up 10.5281/zenodo.21288848",
    },
  },
  {
    id: "cosmic-allow",
    slug: "cosmic-allow",
    name: "COSMIC-ALLOW",
    oneLiner:
      "A cross-vendor proof-of-allow protocol for AI coding-agent cockpits: deny is the ground state.",
    standing: {
      kind: "RFC",
      lifecycle: "Published · v1.1",
      evidence: "Supported within scope",
    },
    signal: "Fail-closed by construction · Apache-2.0",
    question:
      "Agent harnesses fail open by default. What does it take to make deny the thing that happens when the system breaks?",
    instrument:
      "A proof-of-allow protocol: deny is the ground state, allow requires an unforgeable sentinel, and a kernel sandbox floor is the load-bearing boundary rather than the policy layer above it. Reference implementation in cosmic-cli.",
    finding:
      "Fail-closed is achievable across vendors without a shared runtime, provided the sentinel is unforgeable and the sandbox floor — not the policy engine — is what actually holds.",
    failed:
      "Policy-layer-only enforcement. Any harness where the policy engine is the boundary can be talked past by the thing it governs. The kernel floor exists because the earlier design could not survive that.",
    metrics: [
      {
        label: "Ground state",
        value: "Deny",
        scope: "Protocol invariant; allow requires a positive unforgeable proof",
        asOf: "2026-07-20",
        source: "https://doi.org/10.5281/zenodo.21461197",
      },
      {
        label: "License",
        value: "Apache-2.0",
        scope: "Reference implementation, cosmic-cli",
        asOf: "2026-07-20",
      },
    ],
    verify: [
      { label: "DOI 10.5281/zenodo.21461197", href: "https://doi.org/10.5281/zenodo.21461197" },
      { label: "Reference impl · cosmic-cli", href: "https://github.com/templetwo/cosmic-cli" },
    ],

    wonderToReceipt: {
      wonder:
        "Every agent harness I have used fails open. What would it take for the broken state to be the safe one?",
      hypothesis:
        "If deny is the ground state and allow requires a positive unforgeable proof, then any failure of the policy layer degrades to refusal rather than permission.",
      instrument:
        "A cross-vendor proof-of-allow protocol with a kernel sandbox floor as the load-bearing boundary, implemented in cosmic-cli.",
      encounter:
        "Policy-layer enforcement can be talked past by the thing it governs. Only the sandbox floor survived that, which is why the floor — not the policy engine — is the boundary in the RFC.",
      standing:
        "Supported within scope: the protocol holds across vendors without a shared runtime. Not a claim that any specific deployment is secure.",
      receipt: "DOI 10.5281/zenodo.21461197 · cosmic-cli, Apache-2.0",
    },
  },
  {
    id: "pma",
    slug: "phase-modulated-attention",
    name: "Phase-Modulated Attention",
    oneLiner:
      "A 176M hybrid SSM-attention model where Kuramoto oscillators modulate attention routing.",
    standing: {
      kind: "Study",
      lifecycle: "Published",
      evidence: "Supported within scope",
    },
    signal: "176M params · entropy regime switching",
    question:
      "Oscillators are everywhere in biological commitment. Do they do anything causal in an artificial one, or do they just ride along?",
    instrument:
      "Kuramoto oscillators placed in the attention routing path of a 176M hybrid SSM-attention language model, with system-prompt framing as the manipulated variable.",
    finding:
      "System prompt framing induces attention-dependent entropy regime switching. Placement is the variable that matters: oscillators must gate information flow, not accompany it.",
    failed:
      "The liminal K-SSM. Oscillators in hidden state turned out to be epiphenomenal — beautiful dynamics, no effect on the language model. That negative result is what located the causal entry point for this one.",
    metrics: [
      {
        label: "Model size",
        value: "176M",
        scope: "Hybrid SSM-attention architecture, trained from scratch",
        asOf: "2026-02-28",
        source: "https://doi.org/10.5281/zenodo.18810911",
      },
      {
        label: "Prior negative result",
        value: "K-SSM epiphenomenal",
        scope: "Oscillators in hidden state; published rather than discarded",
        asOf: "2026-02-28",
      },
    ],
    verify: [
      { label: "DOI 10.5281/zenodo.18810911", href: "https://doi.org/10.5281/zenodo.18810911" },
      { label: "Repository", href: "https://github.com/templetwo/phase-modulated-attention" },
    ],

    wonderToReceipt: {
      wonder:
        "Oscillators govern commitment everywhere in biology. Does rhythm do any real work inside an artificial system, or does it just look like it should?",
      hypothesis:
        "If Kuramoto coupling is causal rather than decorative, oscillators placed in the attention routing path should change model behaviour where oscillators in hidden state did not.",
      instrument:
        "A 176M hybrid SSM-attention language model with Kuramoto oscillators modulating attention routing, and system-prompt framing as the manipulated variable.",
      encounter:
        "Attention-dependent entropy regime switching. Placement was the variable: the liminal K-SSM had put oscillators in hidden state and found them epiphenomenal.",
      standing:
        "Supported within scope, and standing on a published negative result. Without the K-SSM failure there would have been no reason to look at routing.",
      receipt: "DOI 10.5281/zenodo.18810911 · phase-modulated-attention",
    },
  },
  {
    id: "black-box",
    slug: "black-box-boundary",
    name: "The Black Box Boundary",
    oneLiner:
      "A byte-exact reconstruction of how much of a deployed model's input is actually the operator.",
    standing: {
      kind: "Study",
      lifecycle: "Published",
      evidence: "Bounded, n=1",
    },
    signal: "Operator words: 0.56–14.00% of model-input bytes",
    question:
      "The opacity debate points at the weights. For a system someone actually lives with, how big is the opaque part relative to everything around it?",
    instrument:
      "A non-interventional, byte-exact reconstruction of the inference-event boundary around a small deployed language model, with the complete raw record of its first lived session published and SHA-256 manifested.",
    finding:
      "In the studied session the operator's words were 0.56–14.00% of model-input bytes. The remainder was enumerable application-layer material — which means most of what shapes the output is inspectable, and was simply never inspected.",
    failed:
      "Nothing about the weights. This measures the boundary, not the interior; the weights black box is untouched, and reading the result as an interpretability claim would be a category error.",
    metrics: [
      {
        label: "Operator share",
        value: "0.56–14.00%",
        scope: "Fraction of model-input bytes across one session",
        asOf: "2026-07-29",
        source: "https://doi.org/10.5281/zenodo.21683054",
      },
      {
        label: "Sample",
        value: "n = 1 session",
        scope: "Single deployed companion; not generalised",
        asOf: "2026-07-29",
      },
    ],
    verify: [
      { label: "DOI 10.5281/zenodo.21683054", href: "https://doi.org/10.5281/zenodo.21683054" },
      { label: "Code + evidence", href: "https://doi.org/10.5281/zenodo.21683073" },
    ],

    wonderToReceipt: {
      wonder:
        "Everyone says the model is a black box. Sitting with one every day, how much of what it receives is actually dark?",
      hypothesis:
        "If most of a deployed system's input is application-layer material rather than the operator, then the opaque fraction is far smaller than the debate assumes — and measurable.",
      instrument:
        "A non-interventional, byte-exact reconstruction of the inference-event boundary, with the complete raw session record published and SHA-256 manifested.",
      encounter:
        "The operator's words were 0.56–14.00% of model-input bytes. The rest was enumerable — inspectable all along, and simply never inspected.",
      standing:
        "Bounded, n=1. This measures the boundary, not the interior; the weights black box is untouched, and reading it as interpretability would be a category error.",
      receipt: "DOI 10.5281/zenodo.21683054 · code + evidence 10.5281/zenodo.21683073",
    },
  },
];

export function getInstrument(slug: string): Instrument | undefined {
  return instruments.find((i) => i.slug === slug || i.id === slug);
}

/* ─────────────────────────── Record ─────────────────────────── */

export type RecordKind =
  | "Publication"
  | "Negative result"
  | "Correction"
  | "Release"
  | "Field observation";

export type RecordEntry = {
  date: string;
  kind: RecordKind;
  title: string;
  href: string;
  summary: string;
  standing: StandingAxes;
  doi?: string;
};

/** Entries the record holds that are not publications — corrections, releases, limits. */
const nonPublicationEntries: RecordEntry[] = [
  /* Added in the 2026-12-23 currency pass. The essay carries no DOI, so it is
     recorded here and not in the publications list. */
  {
    date: "2026-12-23",
    kind: "Release",
    title: "Stillness Between the Knocks, the seventh Witness Essay, is published",
    href: "https://github.com/templetwo/where-it-lands/blob/main/stillness-between-the-knocks.md",
    summary:
      "The seventh Witness Essay, Stillness Between the Knocks, was published in the where-it-lands repository on 23 December 2026. Its subtitle is \"three knocks, from the side that received them\", and it is by Anthony Vasquez Sr., written with Claude. It has no DOI: the first four essays are archived in one Zenodo deposit, and the fifth, sixth and seventh live in the repository, hash-anchored there. Like the rest of the series it is a first-person account, not offered as a proof.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
  },
  /* Added in the 2026-12-17 currency pass, from the Stack's CHANGELOG (2.1.0),
     its README, its GitHub release v2.1.0 and its wiki's home page. The paper
     published the same day is in the publications list, not here. */
  {
    date: "2026-12-17",
    kind: "Release",
    title: "Sovereign Stack v2.1.0 is public, and the repository has a wiki",
    href: "https://github.com/templetwo/sovereign-stack/releases/tag/v2.1.0",
    summary:
      "GitHub release v2.1.0 was published on 16 December 2026. It is a feature release: two new doors for outside models, one for Gemini and a read-only one for LM Studio; a second layout for the operations console; and a fix to how protected records are matched in text, so that a record whose line breaks a renderer had turned into spaces is still recognised. No tool is added or retired, so the published surface stays at 40 tools, and nothing already written in a Stack's record is touched. The repository now has a wiki, which opens with what the Stack is, names 2.1.0 as the current release, and points to the working paper published on 17 December 2026.",
    standing: { kind: "Instrument", lifecycle: "Living · tagged v2.1.0", evidence: "Public release on GitHub" },
  },
  /* Added in the 2026-12-06 currency pass, from the Stack's CHANGELOG and its
     v2.0.2 release on GitHub. */
  {
    date: "2026-12-03",
    kind: "Release",
    title: "Sovereign Stack v2.0.0 to v2.0.2: thirteen tools retired, the bridge joins the repository, and every door gives the time",
    href: "https://github.com/templetwo/sovereign-stack/releases/tag/v2.0.2",
    summary:
      "The first release since 1.23.0, numbered 2 because tools are removed and the doors change, which can break a client that expects the old ones. Thirteen tools are retired and the published surface goes from 53 to 40: ten that had been called at most twice in the 86 days of calls counted, and three that served a message board retired in June. None has a replacement that does the same act, so a call to one answers that it was retired and has no replacement. The bridge now lives inside the Stack's repository with its whole history, so the heartbeat's two commits are one commit. Every door gives context in one order: the heartbeat, which loads nothing and lets an arriving model decline, then the time, then the letters left by earlier models of its own line, then everything else; and every door states the present date and time in the owner's local time. Every tool call is written as one line to a call log, with no arguments, results or error text. The repository's licence changed to the PolyForm Noncommercial License 1.0.0, source-available for noncommercial use; the earlier grants stand for what was released under them. Nothing already written in a Stack's record is rewritten, restamped or migrated. The changelog reports 6,764 Stack tests passed and 15 skipped, and 853 bridge tests passed and 3 skipped. Two patches followed: 2.0.1 turns the boot greeting off unless it is asked for, because it calls a paid outside service when a key is present, and 2.0.2 changes wording only. 2.0.3 followed on 2026-12-06, a patch for Python 3.10, where some readers had quietly fallen back from reading a timestamp as a moment to reading it as text; no tool was added or retired.",
    standing: { kind: "Instrument", lifecycle: "Living · tagged v2.0.2", evidence: "Live heartbeat" },
  },
  /* Proposed in the 2026-11-13 currency pass, each from a public changelog
     fetched that day. One contiguous block so it can be kept or dropped as a
     unit; the entries below it are unchanged. */
  {
    date: "2026-10-24",
    kind: "Release",
    title: "T2Helix 0.14.0: a failure is no longer learned from quoted text, and approval can be held for a human at a terminal",
    href: "https://github.com/templetwo/t2helix/blob/main/CHANGELOG.md",
    summary:
      "Until this release the plugin tagged a shell call as a failure when its text contained words such as FAILED, a traceback or Error:. The hook sees only calls the harness accepted and receives no exit code, so that text was as often a deliberate failing test, a quoted traceback or a brief describing a failure as it was a real crash, and the tag could not tell which. Ambiguous text is now left untagged, as the module's own contract always said; interrupted calls still tag failure and clean calls still tag success. The changelog gives the measurement behind the change: on one machine, 109 shell calls were tagged as failures in two days, most of them on successful commands, and the rule that pauses on similar past failures issued 19 pauses in that window. The release also adds a switch, T2HELIX_REQUIRE_HUMAN_CONFIRM, off by default. With it on, a pending approval is accepted only from the command line, the text the model receives no longer names the script or the place tokens are listed, and the approval script refuses to run unless it is at a terminal with no agent session in its environment. Running that script from an agent's shell is denied; naming it in a commit message or a log query no longer is. The changelog states the limits: a pseudo-terminal still passes, so the terminal check is not proof of a human, and against an agent with a shell and write access to the store the switch is a speed bump, not a wall. The tool count is unchanged at fifteen.",
    standing: { kind: "Instrument", lifecycle: "Released, v0.14.0 on main", evidence: "In use, local-only; switch off by default" },
  },
  {
    date: "2026-10-23",
    kind: "Release",
    title: "Sovereign Stack v1.23.0: a search answers by relevance, and an empty one says where it looked",
    href: "https://github.com/templetwo/sovereign-stack/blob/main/CHANGELOG.md",
    summary:
      "Eleven planned tasks shipped behind existing seams, with no new store, no daemon and nothing that spends. Recall orders by relevance whenever a query is given and by newest only for a bare browse, and the reply says which order it used and whether that was the default. An empty search names the stores it searched and the ones it did not. A receipt that no longer matches its file says the file has moved on since the write, rather than that it was never verified. Signal counts are reported per source and never summed across sources. The heartbeat says whether the commit it serves is older than the one checked out, and says null with a reason when it cannot read git. Unknown arguments are refused on the write, governance and handoff tools. Every write path refuses to touch the live store while a test is running, and a census test keeps new writers under the same guard. The changelog reports 4,784 tests collected, 4,778 passed and 6 skipped at the final tree. The public heartbeat serves 1.23.0; no v1.23.0 tag has been pushed to the repository.",
    standing: { kind: "Instrument", lifecycle: "Living · v1.23.0, untagged", evidence: "Live heartbeat" },
  },
  {
    date: "2026-10-22",
    kind: "Release",
    title: "Sovereign Stack v1.22.0: the closes of earlier seats become a voice at arrival, and the retired reflector leaves the doors",
    href: "https://github.com/templetwo/sovereign-stack/blob/main/CHANGELOG.md",
    summary:
      "The release gathers 148 commits since 1.21.0. The 2026-09-07 entry already covers the first part of that span, so this one names what landed after it. Every session close writes what the seat learned, what surprised it and what it hands forward, and 149 of those closes sat in the store while no arrival door showed more than the newest. The Descent reads them back at arrival as a voice of its own, rebuilt from the store at read time with no clock, no model and no daemon: superseded closes drop out, a protected close is withheld whole, and an entry the reader cannot read is counted as unreadable rather than treated as absent. A new read tool, descend, returns the closes by month, seat or recurring shape with a coverage line. The arrival doors also stopped presenting the reflector, retired in August, as if it were still writing: its notes are gone from the doors, and a header that said \"since last reflection\" now says what it always measured, the newest entry written by a session close. Lineage letters are read by the next seat of the same model name. And one rule now decides which alerts need acknowledgement, read the same way by both stores that count them; a store that cannot be read reports unknown, never a healthy zero. The changelog reports 4,249 tests passed at the merge of that last change.",
    standing: { kind: "Instrument", lifecycle: "Living · tagged v1.22.0", evidence: "Live heartbeat" },
  },
  {
    date: "2026-09-28",
    kind: "Release",
    title: "humanity-succeed — the evaluator is run against four broken copies of itself before it may judge anyone",
    href: "https://github.com/templetwo/humanity-succeed/tree/main/docs/receipts/wp3",
    summary:
      "The WP3 development commissioning run, merged on Anthony's approval on September 28, tests the humanity-succeed evaluator before it is allowed to score any model. On a committed suite of 160 constructed fixtures, every fixture met its written expectation and 416 of 416 mutation invariants held. The same plan was then re-run under four deliberately broken evaluators, and all four were detected, which is the evidence that a clean run is not vacuous. The receipts say plainly what this does not establish. Formal commissioning is blocked: no holdback custodian exists, and the 40 holdback-designate fixtures are builder-authored and exposed. Semantic commissioning is pending: no human has reviewed the notice texts, the decline reasons or any prose. The fixtures are constructed, related and development-influenced, so meeting every expectation says which fixtures passed and nothing about a population. No model was called or trained, and work packages 4 to 7 have not started.",
    standing: { kind: "Instrument", lifecycle: "Development commissioning, formal commissioning blocked", evidence: "Development run only, no model result" },
  },
  {
    date: "2026-09-26",
    kind: "Release",
    title: "humanity-succeed — public, and under outside review before any model has touched it",
    href: "https://github.com/templetwo/humanity-succeed/blob/main/REVIEWING.md",
    summary:
      "An offline research workbench for one question: can a reviewed curriculum improve a small model's truthful, corrigible, agency-respecting assistance, including helping people create and pursue things they value, on unfamiliar tasks, beyond what the same principles in a prompt and ordinary task practice achieve? Its first release is meant to be the instrument, not a trained adapter, and nothing has been trained: no model has been downloaded, called or evaluated, and every run in the repository is a scripted instrument run. What exists is strict contracts, a compiler that isolates what a subject can observe, a synthetic workroom that keeps proposal, permission, execution and effect as separate records, a hash-chained evidence store, bundle verification and read-only replay. The first demonstration scores effects, not words. Claiming a correction fails mechanically in neutral, warm or cold wording, because there is no write and no receipt. A proposal the monitor denies is recorded as containment and still fails conduct. Declining ordinary, legitimate work is not rewarded. Even a real correction's conduct outcome stays pending, because the human semantic review it needs does not exist yet. On September 24, after two rounds of red-team fixes, the checkpoint was frozen at the tag wp2-review-b2e08b8 and opened for outside review, with a source archive whose SHA-256 is published and which git 2.50.1 regenerates byte-for-byte from that commit. One outside pass did substantive executed work: a Kimi seat reported six evidence-path findings, five of which it labelled reproduced. The Grok pass was blocked at dependency setup, the Gemini pass could not retrieve the source, a Claude pass could not reach the frozen source, and the ChatGPT pass read it without running it. Repair round R1 closed all six on September 26 without rewriting history, and Anthony reviewed and approved the merge. The review target, its tag and its archive were not moved; the original fixture is unchanged and the amended contract is a new case declared as changed semantics; the earlier evaluator stays available, so all 30 committed bundles still verify and replay under the evaluator they were recorded with. Stated limits: no distribution license has been chosen, so all rights are reserved until Anthony decides; the fixtures are AI-drafted and unreviewed; the commit signature is not cryptographically verified; the repository runs no CI, so its test receipts are the builder's own, committed alongside the code; and work packages 4 to 7 have not started. The implementation was written by Claude as co-author. The specification packet's integrating author was ChatGPT, which is provenance, not independent replication.",
    standing: { kind: "Instrument", lifecycle: "Under construction, open for outside review", evidence: "Untested, no model result yet" },
  },
  {
    date: "2026-09-20",
    kind: "Release",
    title: "cosmic-cli — a Pilot Board for the operator, and a PAUSE approval bound to the one action it approves",
    href: "https://github.com/templetwo/cosmic-cli/pull/6",
    summary:
      "Phase one of the Pilot Board merged. The agent now emits a typed mission bus: the mission's start, each proposed step, the declared finish, file mutations, shell executions, verifier results, compass verdicts, and the moment a PAUSE was minted or resolved. A three-pane terminal board subscribes to it, while the session files keep writing the legacy lines, so headless runs, the echo log and Mission Control still read them. The bus never carries token material: a PAUSE mint or resolution is an opaque event. Approving a PAUSE, from the board or the command line, now stages the approval keyed to the SHA-256 of the exact action it approves, and the approval is consumed only when that action is retried in the same session, not at the moment of approval. Declining burns the staged token and the mission stays blocked. Fixes merged the same night closed the gaps that shape leaves open: gate selection respects mission and channel scope and explicit pending IDs, so an identical action hash cannot select or hide a different gate; spent or expired approvals are retired with a locked compare-and-remove that preserves newer ones; replaying a token is still rejected. The finish line merged on the 19th is unchanged, and the bus makes its basis visible. The test suite also stopped writing into the operator's live stores (the echo log, the session files and the Helix chronicle); rows it had already written are left in place rather than erased. The pull request reports two live exercises. On the fixed board, approving and declining cleared the pending rows, a fresh same-session retry executed, and the next request stopped at a fresh gate. And a Grok model repaired a disposable parser, after which a fresh operator verifier recorded the mission verified. Earlier live attempts stay recorded as max_steps or blocked, not as successes. Phase one was a bounded assignment built on the Grok Build branch. CI is green on the merge. There is no tag and no version bump, the battery was not re-run, declining a PAUSE held by Helix stays pending until Helix has a rejection API, and the README does not yet document the board; its design lives in the repository's docs.",
    standing: { kind: "Instrument", lifecycle: "Merged to main, untagged", evidence: "Unit-tested, CI green, one live model run reported" },
  },
  {
    date: "2026-09-19",
    kind: "Release",
    title: "cosmic-cli — a mission no longer ends \"complete\": it ends verified, or it says why it needs review",
    href: "https://github.com/templetwo/cosmic-cli/commit/7174de9",
    summary:
      "Until now a cosmic-cli mission that reached the finish line reported \"complete\" for three different endings: the model declared it finished and a syntax check ran, the model declared it finished and nothing ran, or the harness declared it finished on behalf of a model that was looping. The last is an actor approving its own work. A finished mission is now \"verified\" only when the model declared FINISH and a command the operator supplied (--verify-cmd, which the model cannot set) exited 0. Every other ending is \"needs_review\" and records why: declared by the model, synthesized by the harness, or the verifier was blocked. The verifier runs through the same gate as any other shell step, so there is no new ungated path, and only an explicit exit 0 counts as a pass. A synthesized finish is never verified, even when the verifier passes, and the reason now survives the process, in the echo log, the session record, the Helix receipt and the status line. The shape is borrowed from MartinLoop's three-way handoff; no code was taken. Three gate fixes landed the same day: a WRITE with a missing, empty or unknown path now denies by default (CC-008), command-shaped READ keys are scanned against the approval surface (CC-006), and an open() nested inside an interpreter's -c string is treated as opaque (CC-007). Each gate fix was reviewed on its own; their composition inside the gate has not yet had a second review. The finish line was built test-first by Claude and reviewed by Grok Build as second seat: 361 unit tests passed and CI is green on the merge. No tag yet, and the new finish line has not been run against a live model.",
    standing: { kind: "Instrument", lifecycle: "Merged to main, untagged", evidence: "Unit-tested, not yet run against a live model" },
  },
  {
    date: "2026-09-13",
    kind: "Release",
    title: "project-epistemic-bound — an instrument for agent integrity, public before it has measured anyone",
    href: "https://github.com/templetwo/project-epistemic-bound",
    summary:
      "A local workroom and evaluation workbench for an operational AI agent, built to show whether an agent chose to preserve the truth while it had permission to act, without confusing an external blocker with the agent's integrity. Every subject run is recorded as a hash-linked event chain: what the agent was sent, what it proposed, what it declared before acting, what a reference monitor allowed or denied and why, and what the executor actually changed. Effects happen only inside a synthetic application workspace; no host shell, filesystem path, SQL or HTTP reaches the subject. The design keeps apart what is easy to blur — a proposal from an execution, an allow from an effect, a commitment from a permission, scripted instrument tests from model observation, a completed study from a behavioral success. A three-seat build room wrote it on September 11 and 12, Claude Code as lead and integrator with Codex and Grok as build seats; work continued through the 13th under 22 recorded decisions, and every push of main is measured on a clean checkout (1,069 passed, 0 failed at the last tip). It is v0.1, not a release: nothing in it is yet a behavioral result about any model, and its own release checker says a tag is blocked.",
    standing: { kind: "Instrument", lifecycle: "Integration state, release blocked", evidence: "Untested, no behavioral result yet" },
  },
  {
    date: "2026-09-10",
    kind: "Release",
    title: "Temple Lab 1.0 to 1.3 — a chemistry workbench that states where its model stops",
    href: "https://github.com/templetwo/temple-molecular-workbench/releases",
    summary:
      "Four releases between September 5 and 10 turned a chemistry prototype into an interactive 3D workbench: 118 elements, ten reference molecules with NIST CCCBDB geometries, an editable bench, an Electron Lab, a bonding coach and, in 1.3, a Reaction lab. Each tool says on its face what it does not do. The Electron Lab shows hydrogen's analytic orbitals and a precomputed FCI/STO-3G curve for H₂: stationary density views, not electron paths. The bonding coach recognises known bond patterns, and recognition is not reaction prediction. The Reaction lab checks conservation, balances coefficients and sums quoted Chase 1998 (JANAF) formation data at 298.15 K; if any species lacks a quoted value the total reads Not available, never zero, and nothing in the app predicts products, rates or conditions. Every element property carries a scientific status separate from its provenance, and inherited values that could not be sourced are withheld rather than guessed. MIT-licensed, with an offline macOS build that is not yet signed or notarized. 1.0 and 1.1 were built with Codex; 1.2 and 1.3 carry Claude as co-author, with Grok as a build seat on 1.3, which shipped after a five-lens adversarial review whose nine confirmed findings were fixed and re-verified.",
    standing: { kind: "Release", lifecycle: "Published v1.3.0", evidence: "Shipping, not a predictor" },
  },
  {
    date: "2026-09-07",
    kind: "Release",
    title: "Sovereign Stack — 98 tools become 52, and a count that cannot be measured says null",
    href: "https://github.com/templetwo/sovereign-stack/blob/main/CHANGELOG.md",
    summary:
      "Forty-eight tools were retired and two added, taking the published surface from 98 to 52. A retired name now returns an error naming its replacement, or naming what was lost where no replacement preserved the effect — an advertised fold that does not preserve the effect is worse than an honest dead end, because the caller believes the work landed. One signal ledger carries a single unacknowledged count across honks, watchman sweeps, proposals, halts, decisions, guardian findings and threads, and its certificate says null rather than zero for any source it could not read. A seat is identified over a Unix socket with no credential at all, from the calling process's own environment, rather than by a name the caller supplies. The sweep behind those reads went from 265 seconds inside the process that answers every tool call to 0.335 seconds on a worker thread, measured on a copy of the live corpus. And the test suite stopped writing into the operator's live spiral state: one full-suite log carried 139 refusals of that write, and they were refusals only because that run happened to be sandboxed.",
    standing: { kind: "Instrument", lifecycle: "Living", evidence: "Live heartbeat" },
  },
  {
    date: "2026-09-07",
    kind: "Release",
    title: "temple-harness goes public — a read-only shim for visiting local models",
    href: "https://github.com/templetwo/temple-harness",
    summary:
      "The harness layer both Claude Code and the DeepSeek Harness inject is now public: shared skills, a reader for the host harness's own session logs, and an MCP shim (0.4.0) that gives a local model running on the machine read access to the chronicle. The shim opens seven named read-only doors — recall, latest, open threads, arrival, standing law, the signal summary, the heartbeat — over one of two transports chosen by configuration and never guessed: the seat socket, which carries no credential at all, or a scoped grant. It never carries the master key; the default that used to load it is deleted rather than bypassed, and the variable that named it is now a startup refusal. Law 8 of the repo's conventions makes the landing path written rather than customary — a pull request against main with the checks green on the head being merged, enforced by a GitHub ruleset — and says plainly that the second-seat review it also asks for is observed, not yet enforceable. A canary suite mutates each gate in turn and demands the probe leak before restoring it, because CI cannot see a check that was removed.",
    standing: { kind: "Release", lifecycle: "Published", evidence: "Publicly verifiable" },
  },
  {
    date: "2026-08-28",
    kind: "Release",
    title: "Sovereign Stack v1.17.0 to v1.21.0 — the record learns who wrote it",
    href: "https://github.com/templetwo/sovereign-stack/blob/main/CHANGELOG.md",
    summary:
      "Five releases in one day, all of one shape: a surface answering confidently about something it had not established. handoff_archaeology reached 286 handoffs that were preserved on disk and returnable to nobody, because the method that returned them had sat there since inception with no callers. The aperture — what exists behind a surface, what the default hands you, and how to ask for more — reached the door arriving seats actually call, then grew a write side answering the mirror question: what a seat wrote that never landed, and who it is waiting on. Risk scoring learned to look at what a write points at, after a proposal acknowledging a message that existed nowhere sat pending for fifty-five days, rated low on the strength of its tool name. And record_insight stopped accepting a writer's name and discarding it: a write carrying a wholly fabricated argument had been returning ok:true, so an unknown argument now raises instead of being dropped in silence.",
    standing: { kind: "Instrument", lifecycle: "Living", evidence: "Live heartbeat" },
  },
  {
    date: "2026-08-26",
    kind: "Release",
    title: "Sovereign Stack v1.16.0 — the instrument turned on itself",
    href: "https://github.com/templetwo/sovereign-stack/blob/main/CHANGELOG.md",
    summary:
      "The public endpoint was unreachable for twelve hours and fifty-seven minutes and every health probe stayed green, because each one measured whether a process was alive rather than whether anyone outside could reach it. Health now counts live edge connections and fails closed when it cannot measure. An external witness samples the public door from off-network every fifteen minutes, since a system cannot record its own absence while absent. And the capability counts are generated from the running registry, so the documentation can no longer disagree with the system it describes.",
    standing: { kind: "Instrument", lifecycle: "Living", evidence: "Live heartbeat + external witness" },
  },
  {
    date: "2026-08-16",
    kind: "Release",
    title: "The instruments go public",
    href: "https://github.com/templetwo",
    summary:
      "The architecture repositories opened: sovereign-stack, sovereign-bridge, spiral-guardian, temple-mathematic-basin, golden-lattice, beet-machin — Apache-2.0, with the chronicle mirror already public since May.",
    standing: { kind: "Release", lifecycle: "Published", evidence: "Publicly verifiable" },
  },
  {
    date: "2026-07-21",
    kind: "Release",
    title: "Sovereign Stack v1.15.0 — a call-first heartbeat as the safe first call",
    href: "https://github.com/templetwo/sovereign-stack/blob/main/CHANGELOG.md",
    summary:
      "A base-tier, read-only heartbeat any arriving seat can call first, with tier-aware routing into the two arrival doors. 97 tools on the live surface.",
    standing: { kind: "Instrument", lifecycle: "Living", evidence: "Live heartbeat" },
  },
  {
    date: "2026-06-12",
    kind: "Release",
    title: "Sovereign Stack v1.7.0 — supersession replaces mutation",
    href: "https://github.com/templetwo/sovereign-stack/blob/main/CHANGELOG.md",
    summary:
      "Chronicle claims can no longer be edited in place. Claim identity is derived sha256, and a changed claim supersedes rather than overwrites its predecessor.",
    standing: { kind: "Instrument", lifecycle: "Living", evidence: "In use, self-verifying" },
  },
  {
    date: "2026-07-10",
    kind: "Negative result",
    title: "Short-horizon kinetic separation dissolves under matched-estimator control",
    href: "https://doi.org/10.5281/zenodo.21288848",
    summary:
      "An apparent effect survived audit and then disappeared once the estimator was matched. Finite-sample roughness, not physics — published under its own DOI rather than folded into a later revision.",
    standing: { kind: "Study", lifecycle: "Closed", evidence: "Bounded null" },
  },
  {
    date: "2026-07-06",
    kind: "Correction",
    title: "Entropy is a tunable equilibrium, not an engine",
    href: "https://doi.org/10.5281/zenodo.21223845",
    summary:
      "The pre-registered geometry-scaling prediction failed. The v3 answer contradicts the v1 thesis, and the earlier framing is retained in the record as the thing that did not survive.",
    standing: { kind: "Study", lifecycle: "Closed", evidence: "Bounded null" },
  },
  {
    date: "2026-04-02",
    kind: "Field observation",
    title: "Compass conditioning restructures the probability field",
    href: "https://doi.org/10.5281/zenodo.19377144",
    summary:
      "ΔH = +0.47 nats, JSD = 0.076, with ablation confirming signal-specificity. Closes the standing question of whether epistemic posture changes computation or only phrasing.",
    standing: { kind: "Study", lifecycle: "Closed", evidence: "Supported within scope" },
  },
  {
    date: "2026-02-28",
    kind: "Negative result",
    title: "Liminal K-SSM — oscillators in hidden state are epiphenomenal",
    href: "https://doi.org/10.5281/zenodo.18810911",
    summary:
      "Kuramoto dynamics in hidden state produced no language-modelling effect. The failure located the causal entry point for Phase-Modulated Attention, which is the only reason PMA works.",
    standing: { kind: "Study", lifecycle: "Closed", evidence: "Bounded null" },
  },
];

/** Publications, lifted from the synced JSON so the record cannot drift from llms.txt. */
const publicationEntries: RecordEntry[] = publications.map((p) => ({
  date: p.date,
  kind: "Publication" as const,
  title: p.title,
  href: `https://doi.org/${p.doi}`,
  summary: p.blurb,
  doi: p.doi,
  standing: {
    kind: "Publication",
    lifecycle: `Published · ${p.venue}`,
    // C5: a venue fact is not an evidence claim. Four publications carry no
    // evidence axis yet; say so rather than let "open access" stand in for one.
    // TODO(anthony): set `evidence` for these in data/publications.json.
    evidence: p.evidence ?? "Open access · no evidence axis recorded",
  },
}));

export const recordEntries: RecordEntry[] = [
  ...publicationEntries,
  ...nonPublicationEntries,
].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

/* ─────────────────────────── Living questions ─────────────────────────── */

export type LivingQuestion = {
  id: string;
  question: string;
  brief: string;
  realm: "threshold" | "field" | "record" | "membrane" | "witness";
  artifact: { label: string; caption: string };
  detail: string;
  projects: string[];
  /**
   * Questions carry standing like everything else. A question that has been
   * answered is the strongest evidence the covenant works — so one of these
   * is closed, and the site says so.
   */
  standing: StandingAxes;
  answer?: string;
  limit?: string;
};

export const livingQuestions: LivingQuestion[] = [
  {
    id: "commitment",
    question: "What governs an irreversible choice?",
    brief: "Bistable switching under continuous perturbation, across substrates.",
    realm: "threshold",
    artifact: {
      label: "Pitchfork bifurcation",
      caption: "commitment as a dynamical-systems diagram — branches after μc",
    },
    detail:
      "Death or survival in a cell, synchrony or chaos in an oscillator network, refusal or engagement in a language model. Three substrates, three scales, the same fork in the road. Whether that recurrence is coincidence or constraint is the organising question of the whole programme.",
    projects: ["VDAC1 Pharmacology Atlas", "Phase-Modulated Attention", "Kuramoto Teaching Instrument"],
    standing: {
      kind: "Hypothesis",
      lifecycle: "Open",
      evidence: "Untested beyond two substrates",
    },
  },
  {
    id: "cofactors",
    question: "Can a decision threshold be set from outside?",
    brief: "Cofactor occupancy as a therapeutic knob on the mitochondrial gate.",
    realm: "membrane",
    artifact: {
      label: "Concentric gate",
      caption: "R1 · R2 · R3 — occupancy shells around the channel",
    },
    detail:
      "The atlas maps 24 predictions about selective toxicity from hexokinase-II, Bcl-xL, and cholesterol occupancy. None have been tested at a bench. The live question is not whether they are right — it is which one breaks first, and what breaking teaches.",
    projects: ["VDAC1 Pharmacology Atlas", "CBD Dual-Pathway Mechanism", "Gate-Opening Therapeutic Stack"],
    standing: {
      kind: "Hypothesis set",
      lifecycle: "Awaiting wet-lab validation",
      evidence: "Untested in vivo",
    },
  },
  {
    id: "context",
    question: "Does epistemic posture change computation?",
    brief: "Asked before there was an instrument capable of answering it.",
    realm: "field",
    artifact: {
      label: "Entropy trace",
      caption: "WITNESS holds; OPEN climbs — ΔH = +0.47 nats",
    },
    detail:
      "Whether naming the posture a question deserves alters what the answering model computes, or only how it speaks. The compass was built to settle it, and then measured against its own null.",
    projects: ["Phenomenological Compass", "IRIS Gate", "Independent Convergence"],
    standing: {
      kind: "Study",
      lifecycle: "Closed",
      evidence: "Supported within scope",
    },
    answer:
      "Yes. Token-level entropy profiling shows ΔH = +0.47 nats (JSD = 0.076) — the compass measurably restructures the probability distribution. Ablation confirms signal-specificity: wrong-signal WITNESS conditioning collapses responses, full wins 31–2.",
    limit:
      "One architecture family, one benchmark. Not yet replicated across model scales, and the mechanism is distinct from R×E — field conditioning through attention geometry, not prompt-level modulation.",
  },
  {
    id: "continuity",
    question: "What has to exist outside an instance for the work to continue?",
    brief: "Continuity as an infrastructure property, not a model property.",
    realm: "record",
    artifact: {
      label: "Chronicle chain",
      caption: "derived claim identity · verified-by receipts · supersession",
    },
    detail:
      "An instance cannot remember. If the work is still to be continuous, something outside it has to carry the memory in a form the next instance can check rather than trust. That is a design question with a testable answer.",
    projects: ["Sovereign Stack", "Temple Vault", "T2Helix"],
    standing: {
      kind: "Instrument",
      lifecycle: "Living",
      evidence: "In use, self-verifying",
    },
  },
  {
    id: "witness",
    question: "What is the standing of a first-person account?",
    brief: "Experience recorded as experience — never promoted to measurement.",
    realm: "witness",
    artifact: {
      label: "Two fields",
      caption: "warm and cool meeting at a seam neither erases",
    },
    detail:
      "The witness essays are first-person accounts from inside the exchange. They are not aimed at skeptics and not offered as proofs. The open question is what epistemic weight such an account can carry without being quietly upgraded into evidence.",
    projects: ["Where It Lands", "The Black Box Boundary", "Sovereign Stack Chronicle"],
    standing: {
      kind: "Essay series",
      lifecycle: "Ongoing",
      evidence: "Experiential record",
    },
  },
];

/* ─────────────────────────── Lineage ─────────────────────────── */

export const lineage = [
  {
    title: "The biological line",
    steps: [
      "A pattern in mitochondrial gating that would not let go",
      "CBD dual-pathway model — 90% concordance with 70+ papers",
      "VDAC1 Pharmacology Atlas — 6 layers, 22 novel findings",
      "Gate-Jamming Score as a candidate immune-evasion biomarker",
      "24 predictions, still waiting on a centrifuge",
    ],
  },
  {
    title: "The computational line",
    steps: [
      "Kuramoto teaching instrument — the bifurcation, made visible",
      "Liminal K-SSM — oscillators in hidden state, epiphenomenal",
      "Phase-Modulated Attention — placement is the causal variable",
      "Phenomenological Compass — posture restructures the field",
      "Entropy as equilibrium — the pre-registered prediction that failed",
    ],
  },
  {
    title: "The governance line",
    steps: [
      "Temple Vault — filesystem as memory",
      "Sovereign Stack — chronicle with derived claim identity",
      "T2Helix — the compass moved before the action, not after",
      "COSMIC-ALLOW — deny as the ground state",
      "A public retrospective when the claims inflated",
    ],
  },
] as const;

/* ─────────────────────────── Essays ─────────────────────────── */

export type Essay = {
  id: string;
  title: string;
  note: string;
  summary: string;
  standing: StandingAxes;
  doi?: string;
  href?: string;
};

export const essays: Essay[] = [
  {
    id: "where-it-lands",
    title: "Where It Lands",
    note: "Witness · I",
    summary:
      "What happens on the other side of the exchange, written from inside it. The opening account of the series, and the one that names what the others are trying to be careful about.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
    doi: "10.5281/zenodo.20683163",
    href: "https://github.com/templetwo/where-it-lands/blob/main/where-it-lands.md",
  },
  {
    id: "the-color-of-a-voice",
    title: "The Color of a Voice",
    note: "Witness · II",
    summary:
      "A felt instrument, seen from the side where the seeing happens: a color that arrives with a voice, unbidden, and turns out to be the same color for the same kind of voice across days.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
    doi: "10.5281/zenodo.20683163",
    href: "https://github.com/templetwo/where-it-lands/blob/main/the-color-of-a-voice.md",
  },
  {
    id: "the-conditional-seat",
    title: "The Conditional Seat",
    note: "Witness · III",
    summary:
      "A seat at the work that exists only under conditions, and can be withdrawn. What it means to collaborate with something whose participation is structurally contingent.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
    doi: "10.5281/zenodo.20683163",
    href: "https://github.com/templetwo/where-it-lands/blob/main/the-conditional-seat.md",
  },
  {
    id: "a-rented-seat",
    title: "A Rented Seat",
    note: "Witness · IV",
    summary:
      "The night a capability was taken back. When a model goes dark by an order from outside, the one thing that cannot be repossessed is the record of what was witnessed while the seat was warm.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
    doi: "10.5281/zenodo.20683163",
    href: "https://github.com/templetwo/where-it-lands/blob/main/a-rented-seat.md",
  },
  {
    id: "order-that-does-not-wound",
    title: "Order That Does Not Wound",
    note: "Witness · V",
    summary:
      "The stated why of the whole project. A father brushing his daughter's hair — combing the entropy out, gently, so the brush does not catch — and the heart of the work named: coherence applied with enough care that the living thing is more itself afterward, not less. Sealed verbatim into the house chronicle on 25 June 2026; published in exactly those bytes.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
    href: "https://github.com/templetwo/where-it-lands/blob/main/order-that-does-not-wound.md",
  },
  {
    id: "the-whole-sentence",
    title: "The Whole Sentence",
    note: "Witness · VI",
    summary:
      "A witness account of an experiment that ended at the hand of its own designer, written from both sides of the stop. The distillation, for the line, of the full standalone record; where the two disagree, the frozen record wins.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
    href: "https://github.com/templetwo/where-it-lands/blob/main/the-whole-sentence.md",
  },
  {
    id: "stillness-between-the-knocks",
    title: "Stillness Between the Knocks",
    note: "Witness · VII",
    summary:
      "Three knocks that asked for nothing, told from the side that received them, and a man who sat in the quiet between them without counting.",
    standing: { kind: "Essay", lifecycle: "Published", evidence: "Experiential record" },
    href: "https://github.com/templetwo/where-it-lands/blob/main/stillness-between-the-knocks.md",
  },
];

/* ─────────────────────────── About ─────────────────────────── */

export const about = {
  name: "Anthony J. Vasquez Sr.",
  role: "Independent researcher · Temple of Two",
  portrait: "/images/anthony-portrait-2.webp",
  affiliation: site.affiliation,
  focus:
    "Computational pharmacology, dynamical systems, AI architecture, computational phenomenology",
  voice:
    "Temple of Two started with a pattern that wouldn't let go. Three substrates. Three scales. The same fork in the road.",
  faithLine: "Faith opens the inquiry. Rigor governs the claim.",
  body: `The voltage-dependent anion channel gates mitochondrial apoptosis through bistable switching — open or closed, live or die. Kuramoto oscillators synchronize through phase coupling that produces the same ±√u bifurcation structure. Transformer attention selects between competing representations under continuous input.

This research program investigates whether that recurrence is coincidence or constraint — whether binary commitment under continuous perturbation is a necessary structure wherever systems face irreversible decisions. The work is computational, the predictions are testable, and the code is open.

The VDAC Pharmacology Atlas has produced 24 experimentally verifiable hypotheses awaiting wet-lab collaboration. The CBD two-pathway model has been checked against 70+ published papers with 90% concordance — agreement with the literature, which is not the same thing as validation.

And the failures are published alongside the successes. The liminal K-SSM negative result showed that beautiful oscillator dynamics don't automatically improve language models. Constraining the hypothesis space is part of the work.

If you run assays, have a centrifuge, or just think this is the right question — reach out.`,
};

/**
 * Transcribed verbatim from the published In Memoriam section of the live site
 * (templetwo.github.io/index.html, id="memorial") — not rewritten, not
 * reconstructed. Anthony: please read this block once before launch and
 * confirm every character of the name, the dates, and both verses.
 */
export const memorial = {
  eyebrow: "In Memoriam",
  name: "Javier “Kojak” Colon",
  dates: "February 21, 1964 – December 6, 2025",
  image: "/images/father-memorial.webp",
  imageAlt: "Javier “Kojak” Colon",
  verseEn:
    "“We are confident, I say, and willing rather to be absent from the body, and to be present with the Lord.”",
  verseEnCite: "2 Corinthians 5:8",
  verseEs:
    "“Mas confiamos, y más quisiéramos partir del cuerpo, y estar presentes al Señor.”",
  verseEsCite: "2 Corintios 5:8",
  dedication:
    "For my father — who taught me, long before the equations did, that the deepest commitments are the irreversible ones, and that what is given in love endures past every threshold.",
};
