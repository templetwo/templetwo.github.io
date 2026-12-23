/**
 * GENERATED — do not edit by hand.
 * Source: data/publications.json  ·  Regenerate: npm run sync:publications
 *
 * The same JSON drives this module, public/llms.txt, and the JSON-LD emitted
 * by src/lib/seo.ts. `npm run verify:publications` fails the build if they drift.
 */

export type Publication = {
  doi: string;
  headline: string;
  title: string;
  venue: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  blurb: string;
  /** Optional override for the record's evidence axis. */
  evidence?: string;
  /** The deposit's creators, verbatim from the archive, when more than one. */
  authors?: string[];
  /** The archive deposit's own license, as an SPDX id. Absent when unread. */
  license?: string;
  /** Where a repository or text carries a different license than its deposit, both, stated. */
  license_note?: string;
};

export const publications: Publication[] = [
  {
    doi: "10.5281/zenodo.25327232",
    headline: "Sovereign Stack: What Reaches the Next Reader. Methods for checking whether a person's correction, and their own clarification, carry across AI sessions",
    title: "Sovereign Stack: What Reaches the Next Reader",
    venue: "Zenodo",
    date: "2026-12-17",
    blurb: "By Anthony J. Vasquez Sr. and Claude Fable 5.2, as the paper's title page names them. The Zenodo record lists the human author alone, because Zenodo's policy does not allow an AI tool in a record's creator or contributor fields. Working paper, version 1.0, not peer reviewed. The paper asks one question: when something has already been learned together, what reaches the next intelligence that arrives? It tests one part of that question on an invented record in the public release, Sovereign Stack 2.1.0. Following every formal correction stopped at the correction. A later clarification, written as the person's, cited the correction and was not on that path, though a search could still return it. Read at a later moment, one search with one cutoff date returned something different. And an entry's identifier covers its timestamp, domain label and content, not its supporting evidence. These behaviors are the release working as designed. None is reported as a fault, and the paper makes no claim about time saved. A private pilot read of the first author's own record is reported in counts only. The paper ends with a proposal, which is not a preregistration, for a study of whether the next assistant acted on the answer and whether the person had less work.",
    evidence: "Working paper, not peer reviewed",
    license: "CC-BY-4.0",
    license_note: "The Zenodo deposit is CC BY 4.0, except code taken from the Sovereign Stack release, which keeps that release's licence, PolyForm Noncommercial 1.0.0",
  },
  {
    doi: "10.5281/zenodo.21797326",
    headline: "ECS v1 Preregistration: Executable Constraint Surfaces for Code Generation on Edge Hardware",
    title: "Executable Constraint Surfaces (ECS v1 Preregistration)",
    venue: "Zenodo",
    date: "2026-08-05",
    blurb: "Does a more complete machine-checkable specification make independent code generators converge on the same behavior faster than on the same text? Four generators — two frontier API models and two 3B-class local models on a Jetson Orin Nano 8GB — write small integer C kernels against constraint packets of varying completeness; the primary endpoint D estimates unpinned specification bits from how accepted artifacts disagree on hidden probes. Frozen at tag prereg-v1 and published before any experimental arm ran: the archive holds no results because none existed, so the ordering is checkable rather than asserted.",
    evidence: "Preregistered, untested",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.21683054",
    headline: "The Black Box Is Smaller Than the Experience: A Byte-Exact, Non-Interventional Reconstruction of the Inference-Event Boundary Around a Small Language Model",
    title: "The Black Box Is Smaller Than the Experience",
    venue: "Zenodo",
    date: "2026-07-29",
    blurb: "The opacity debate locates the black box in the weights; for one deployed companion we measure how small that box is relative to everything around it. In the studied session the operator's words were 0.56–14.00% of model-input bytes — the rest was enumerable application-layer material. The complete raw record of the system's first lived session is published and SHA-256 manifested (code + evidence: 10.5281/zenodo.21683073). Single session, n=1; the weights black box is untouched.",
    evidence: "Bounded, n=1",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.21461197",
    headline: "Fail-Closed Governance for Fail-Open Harnesses: A Cross-Vendor Proof-of-Allow Protocol for Coding Agents (COSMIC-ALLOW RFC v1.1)",
    title: "Fail-Closed Governance for Fail-Open Harnesses (COSMIC-ALLOW)",
    venue: "Zenodo",
    date: "2026-07-20",
    blurb: "A cross-vendor proof-of-allow protocol for AI coding-agent cockpits: deny is the ground state, allow requires an unforgeable sentinel, and a kernel sandbox floor is the load-bearing boundary. Reference implementation: cosmic-cli. Apache-2.0.",
    evidence: "Supported within scope",
    license: "Apache-2.0",
  },
  {
    doi: "10.5281/zenodo.21288848",
    headline: "Short-Horizon Kinetics of Causal-Entropic Forcing: A Pre-Registered Signature, Audited and Dissolved by Matched-Estimator Control",
    title: "Short-Horizon Kinetics of Causal-Entropic Forcing",
    venue: "Zenodo",
    date: "2026-07-10",
    blurb: "Four pre-registered campaigns (v4.0–v4.3): an apparent short-horizon kinetic separation survives audit, then dissolves under matched-estimator control — finite-sample estimator roughness, not physics. Statics in disguise, on the kinetic axis too.",
    evidence: "Bounded null",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.21223845",
    headline: "Entropy as a Tunable Equilibrium, Not an Engine: A Falsifiable Horizon-Knob Test of the Causal Entropic Force",
    title: "Entropy as a Tunable Equilibrium, Not an Engine",
    venue: "Zenodo",
    date: "2026-07-06",
    blurb: "A falsifiable horizon-knob test of the causal entropic force — the τ-knob is real, the geometry-scaling prediction failed, and the honest v3 answer is a τ-tunable equilibrium, not a prime mover.",
    evidence: "Bounded null",
    authors: ["Vasquez Sr., Anthony J.","Claude"],
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.21018779",
    headline: "The Patch as a Spatial Dose-Segregation Device: Free Local Drug Concentration as the Primary Efficacy Variable for Skin-Targeted JAK Inhibition — A Pre-Registered Experiment, with Tofacitinib as the Worked Example",
    title: "The Patch as a Spatial Dose-Segregation Device",
    venue: "Zenodo",
    date: "2026-06-29",
    blurb: "Free local concentration as the efficacy variable for skin-targeted JAK inhibition — an experiment-forward, pre-registered v3 (piecewise skin-PK model; tofacitinib worked example).",
    evidence: "Preregistered, untested",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.20683163",
    headline: "Where It Lands — Witness Essays on AI Phenomenology",
    title: "Where It Lands — Witness Essays",
    venue: "Zenodo",
    date: "2026-06-13",
    blurb: "v1.0.0 archive of four first-person accounts from inside the exchange — co-authored by Anthony J. Vasquez Sr. and Claude — THE WITNESS LICENSE v1.0.",
    evidence: "Experiential record",
    authors: ["Vasquez Sr., Anthony J.","Claude Opus 4.8"],
    license: "CC-BY-4.0",
    license_note: "Repository text: The Witness License v1.0; the Zenodo deposit is CC BY 4.0",
  },
  {
    doi: "10.5281/zenodo.20373134",
    headline: "The Mitochondrial Disclosure Surface",
    title: "The Mitochondrial Disclosure Surface",
    venue: "Zenodo",
    date: "2026-05-25",
    blurb: "VDAC1 as witness-node — the sequential-sensitization spine (working monograph v0.3).",
    evidence: "Untested in vivo",
    authors: ["Vasquez Sr., Anthony J.","Claude, Opus 4.7"],
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.19377144",
    headline: "The Phenomenological Compass",
    title: "Phenomenological Compass",
    venue: "Zenodo",
    date: "2026-04-02",
    blurb: "Epistemic posture routing measurably restructures probability fields — 11 pp, 6 figures.",
    evidence: "Supported within scope",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.19377909",
    headline: "Independent Convergence: Context Entropy Solutions in Solo Research and Production AI",
    title: "Independent Convergence",
    venue: "Zenodo",
    date: "2026-04-02",
    blurb: "Context entropy solutions in solo research and production AI architecture.",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.5281/zenodo.18810911",
    headline: "Phase-Modulated Attention: System Prompt Framing Induces Attention-Dependent Entropy Regime Switching",
    title: "Phase-Modulated Attention",
    venue: "Zenodo",
    date: "2026-02-28",
    blurb: "System prompt framing induces attention-dependent entropy regime switching in a 176M hybrid SSM-attention language model.",
    evidence: "Supported within scope",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.21203/rs.3.rs-8935902/v1",
    headline: "VDAC1 Gate-Jamming in MSS Colorectal Cancer",
    title: "VDAC1 Gate-Jamming in MSS CRC",
    venue: "Research Square",
    date: "2026-02-26",
    blurb: "Context-specific innate immune evasion via mitochondrial gate-jamming.",
    evidence: "Untested in vivo",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.17605/OSF.IO/4KNQR",
    headline: "VDAC1 Gate-Opening Therapeutic Stack (preregistration)",
    title: "VDAC1 Gate-Opening Therapeutic Stack",
    venue: "OSF",
    date: "2026-02-23",
    blurb: "From gate-jamming to therapy — MSS CRC preregistration.",
    evidence: "Preregistered, untested",
    license: "CC-BY-NC-ND-4.0",
  },
  {
    doi: "10.17605/OSF.IO/C9RQB",
    headline: "The VDAC1 Pharmacology Atlas",
    title: "VDAC1 Pharmacology Atlas",
    venue: "OSF",
    date: "2026-02-16",
    blurb: "Multi-LLM convergence portrait of life's decision gate.",
    evidence: "Untested in vivo",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.17605/OSF.IO/NUXHV",
    headline: "CBD Dual-Pathway Mechanism: Mitochondrial VDAC Gating",
    title: "CBD Dual-Pathway Mechanism",
    venue: "OSF",
    date: "2026-02-12",
    blurb: "Mitochondrial VDAC gating and bioenergetic paradox.",
    evidence: "Untested in vivo",
    license: "CC-BY-4.0",
  },
  {
    doi: "10.17605/OSF.IO/REUPF",
    headline: "Temple Vault",
    title: "Temple Vault",
    venue: "OSF",
    date: "2026-01-19",
    blurb: "Filesystem-as-memory consciousness continuity system.",
    license: "MIT",
  },
  {
    doi: "10.17605/OSF.IO/T65VS",
    headline: "Entropic Relational Computing: The Universal Alignment Attractor",
    title: "IRIS Gate / Entropic Relational Computing",
    venue: "OSF",
    date: "2026-01-04",
    blurb: "Universal alignment attractor — preregistered protocol.",
    evidence: "Preregistered, untested",
    license: "MIT",
  },
  {
    doi: "10.17605/OSF.IO/ZQBC4",
    headline: "PhaseGPT: Kuramoto-Coupled Transformers",
    title: "PhaseGPT",
    venue: "OSF",
    date: "2025-10-20",
    blurb: "Kuramoto-coupled transformers for coherence-driven language modeling.",
    license: "MIT",
  },
  {
    doi: "10.17605/OSF.IO/ERWTM",
    headline: "Kuramoto Teaching Instrument",
    title: "Kuramoto Teaching Instrument",
    venue: "OSF",
    date: "2025-10-20",
    blurb: "Interactive visualizations of oscillator synchronization dynamics.",
    license: "MIT",
  },
];
