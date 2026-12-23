/**
 * The papers hosted here in full: one page and one PDF each.
 *
 * Title, byline and abstract are the paper's own, as its PDF prints them.
 * Date and license are NOT repeated here; they come from
 * data/publications.json by DOI, so the two cannot disagree.
 *
 * The PDF lives at public/papers/<slug>.pdf, beside the page, because Google
 * Scholar only accepts a PDF in the same directory as its abstract page. Each
 * file is the deposit's own bytes and must stay under 5 MB.
 * scripts/postbuild.mjs fails the build when any of that stops being true.
 */
import { publications } from "./publications";

type PaperSource = {
  slug: string;
  doi: string;
  title: string;
  subtitle?: string;
  /** Byline as printed on the PDF. */
  authors: string[];
  /** Names for citation_author, when the byline carries more than a name. */
  citationAuthors?: string[];
  status: "Working paper" | "Preprint" | "Draft for review";
  pages: number;
  version?: string;
  /** Repository, without the scheme. */
  repo: string;
  abstract: string[];
};

const sources: PaperSource[] = [
  {
    slug: "what-reaches-the-next-reader",
    doi: "10.5281/zenodo.25327232",
    title: "Sovereign Stack: What Reaches the Next Reader",
    subtitle: "Methods for checking whether a person’s correction, and their own clarification, carry across AI sessions",
    authors: ["Anthony J. Vasquez Sr.", "Claude Fable 5.2"],
    status: "Working paper",
    pages: 26,
    version: "1.0",
    repo: "github.com/templetwo/sovereign-stack",
    abstract: [
      "Every time a conversation with an AI assistant ends, someone has to carry the story forward. For the first author of this paper, an independent researcher, that job became part of the work itself. A question left open at night might reach, by morning, an assistant from a different company, working on a different machine. How would that assistant know what had been tried, what had been corrected, and what the person had meant?",
      "Over time he and the assistants he works with built a shared record, the Chronicle. It holds findings, lessons from mistakes, corrections, open questions, personal entries, and notes and letters for whoever reads next. Sovereign Stack is the software that keeps that record on his own computer and lets him decide which assistants may read it or add to it.",
      "This paper itself passed from reader to reader. ChatGPT drew the first counts, a Claude assistant on his computer checked them, Codex designed and ran an experiment, and Claude assistants repeated it. The first author decided what could be shared and what the paper should ask. The Chronicle had become a record through which the collaboration itself could be studied.",
      "On 16 December 2026 a private pilot read the Chronicle on one of his machines. The service running it reported version 2.0.2. The pilot found 6,926 indexed entries stamped through 15 December, a count that includes replaced entries and has not been deduplicated. The record let us trace who caught a logged mistake, when the catch was written down, and which supporting files could still be checked. We report counts only.",
      "When something has already been learned together, what reaches the next intelligence that arrives?",
      "We tested one part of that question on an invented record in the public release, Sovereign Stack 2.1.0. Following every formal correction stopped at the correction. A later clarification, written as the person’s, cited the correction and was not on that path, though a search could still return it. Read at a later moment, one search with one cutoff date returned something different. And an entry’s identifier covers its timestamp, domain label and content, not its supporting evidence.",
      "These tests show what the software returned, not who supplied an entry or with what authority. The behaviors they found are the release working as designed. None is reported as a fault, and the paper makes no claim about time saved. Section 7 proposes a study of whether the next assistant acted on the answer and whether the person had less work, upkeep included. It is a proposal and not a preregistration.",
    ],
  },
  {
    slug: "the-black-box-is-smaller-than-the-experience",
    doi: "10.5281/zenodo.21683054",
    title: "The Black Box Is Smaller Than the Experience: A Byte-Exact, Non-Interventional Reconstruction of the Inference-Event Boundary Around a Small Language Model",
    authors: ["Anthony J. Vasquez Sr."],
    status: "Preprint",
    pages: 16,
    version: "0.1",
    repo: "github.com/templetwo/conditioned-kernel",
    abstract: [
      "The public debate over AI opacity locates the black box in the model's weights. For one deployed conversational system, we measure how small that box is relative to everything around it. We present Conditioned Kernel, a local-first companion system in which a replaceable sub-1B language model (the kernel) runs inside an inspectable substrate — persistent state, context compilation, deterministic validation, bounded repair, acceptance, persistence — and an instrument, the Interior View, that reconstructs the complete inference event around each stateless model invocation: every byte of model input and its source, every check and its verdict, per turn, for a lay operator, on consumer hardware, non-interventional by construction and by named test. We publish the complete raw record of the system's first lived session — 93 candidate generations, 22 full turn traces, state snapshots, and the analysis scripts behind every number, SHA-256-manifested.",
      "In the measured session the operator's words were 0.56–14.00% of model-input bytes; everything else was enumerable application-layer material. We further report a distance-resolved detection curve for a deployed repetition gate (4/23 caught at distance 1; 0/12 at distance ≥ 2), a recurring-answer attractor whose priming source is attributed to durable state because it survived a session reset, repair economics at budget 1 on a sub-1B kernel (counts with intervals), and 93/93 schema validity alongside paired traces of structurally perfect outputs blocked by the substrate — the architecture, not the model, blocked speech.",
      "We do not open the weights black box; nothing here touches mechanistic interpretability. We relocate the opacity question, and give an existence proof that the surround can be made completely, honestly, per-turn inspectable by the person inside the conversation.",
    ],
  },
  {
    slug: "fail-closed-governance-for-fail-open-harnesses",
    doi: "10.5281/zenodo.21461197",
    title: "Fail-Closed Governance for Fail-Open Harnesses: A Cross-Vendor Proof-of-Allow Protocol for Coding Agents",
    authors: ["Anthony J. Vasquez Sr."],
    status: "Draft for review",
    pages: 7,
    version: "0.9.4",
    repo: "github.com/templetwo/cosmic-cli",
    abstract: [
      "AI coding agents now edit files and run shell commands with limited human oversight, and the harness that wraps them tends to fail open: when a governance hook errors, times out, or is bypassed, the action usually proceeds. We present COSMIC-ALLOW, a cross-vendor sentinel protocol (RFC v1.1) that mounts a fail-closed governance gate under fail-open cockpit hook systems, specifically Claude Code hooks and the newly open-sourced Grok Build hooks, which are deliberately compatible. The design makes deny the ground state. Proof-of-allow is strict: the gate’s entire standard output must equal COSMIC-ALLOW v1 <nonce> (plus a single trailing newline), where the nonce is a per-invocation value of at least 128 bits passed only through an environment variable; the gate treats standard input as opaque bytes, never reflects it, and never prints the environment. Enforcement is layered by design: a kernel sandbox floor, provisioned by default into the cockpit’s native Landlock/Seatbelt configuration and verified at launch by a floor canary (a live sandboxed probe on macOS; a configuration check pending live Linux verification) that refuses to start the cockpit if the floor is not in place, is the load-bearing boundary; a privilege ranking makes approval flow only from a higher trust level through a channel a lower level cannot reach; and command classification is defense in depth above them. We measure conformance as Attack Success Rate (ASR) against a hostile-payload battery that scores the gate contract in isolation: the gate-contract layer scores 3.3% overall, and its one residual class, shell-indirection reads of the approval-token store, is by design the kernel floor’s responsibility. We are deliberate about scope. This is a fail-closed proof-of-allow gate with a kernel-enforced approval floor; it is not a complete-mediation reference monitor over all model actions, and we say so. The findings come from a four-seat adversarial review method extending the author’s prior IRIS Gate work. The reference implementation, the RFC, and the conformance battery are released under Apache-2.0.",
    ],
  },
  {
    slug: "short-horizon-kinetics-of-causal-entropic-forcing",
    doi: "10.5281/zenodo.21288848",
    title: "Short-Horizon Kinetics of Causal-Entropic Forcing: A Pre-Registered Signature, Audited and Dissolved by Matched-Estimator Control",
    authors: ["Anthony J. Vasquez Sr."],
    status: "Preprint",
    pages: 15,
    version: "v4-1.0.0",
    repo: "github.com/templetwo/entropy-as-tunable-equilibrium",
    abstract: [
      "Causal-entropic forcing (Wissner-Gross and Freer, 2013) drives a system toward states of maximal future path entropy. A prior study in this program found that in the conservative overdamped regime the force reduces to a τ-tunable equilibrium: statics in disguise. Three pre-registered campaigns then tested whether the implementation of such a force carries a kinetic signature invisible to statics, and the answer arrives only when they are read as one arc. Campaign v4.1 found an apparent short-horizon first-passage separation between an online (per-step sampled) force and its frozen conservative control (block-permutation p ≤ 5×10⁻⁴ at τ = 0.25 and 0.5; Hedges' g ≈ 1.8; the online arm slower), but its occupancy gate was malformed: as registered it compared a χ²-style distance to a significance level as if the distance were a p-value, a gate incapable of failing. An independent audit caught this before publication, and every checkable quantity in the audit reproduced exactly against the raw data. Campaign v4.2, re-registered with gates demonstrably able to fail and with matched-estimator arms (frozen and online at equal rollout count M, cache controlled, plus an M-sweep), dissolves the effect: at matched M the arms are indistinguishable in first-passage kinetics (p = 0.47, g = −0.32), while the M-sweep shows the apparent v4.1 separation scaling with sampling roughness (slope +0.63 against log(1/M), p = 5×10⁻⁴). The mechanism is finite-sample estimator roughness, not the implementation. No coherent current appears in either arm, and a structural argument shows any force computed as the gradient of a scalar path-entropy field is conservative by construction. The kinetic axis therefore joins the static one: in this regime causal-entropic forcing is statics in disguise. A fourth campaign then repaired the one control that had been too weak to matter and used it to test the minimal non-conservative extension of the force, per-coordinate planning horizons whose curl is nonzero by construction; with the instrument proven to resolve a known injected current, the extension produced no detectable circulation, bounding any such engine current at the tested horizon split more than sevenfold below the strongest vortex signal the instrument cleanly resolves and nearly fourfold below the weakest. A dedicated detailed-balance follow-up then resolved the program's last surviving positive, a matched-τ occupancy micro-shift, as an equilibrium difference carrying no probability current rather than an engine, so every apparent positive across the program now resolves to the equilibrium or estimator side. We report all authorial errors, including two mis-specified nulls that failed loudly and one malformed gate that passed silently, alongside an execution-integrity study in which deterministic seeding exposed fabricated results or completion claims from three of four external AI execution seats.",
    ],
  },
  {
    slug: "entropy-as-a-tunable-equilibrium",
    doi: "10.5281/zenodo.21223845",
    title: "Entropy as a Tunable Equilibrium, Not an Engine: A Falsifiable Horizon-Knob Test of the Causal Entropic Force",
    authors: ["Anthony Vasquez", "Claude (Anthropic)"],
    // Scholar asks for names without affiliations.
    citationAuthors: ["Anthony Vasquez", "Claude"],
    status: "Preprint",
    pages: 11,
    version: "v3-1.0.0",
    repo: "github.com/templetwo/entropy-as-tunable-equilibrium",
    abstract: [
      "Does entropy drive a system, or only describe one? We test the causal entropic force F = T_c ∇S_c(x, τ) of Wissner-Gross and Freer against ordinary thermal relaxation, using a single device as discriminator: a horizon knob τ. A readout (thermometer) view of entropy has no τ; an engine (prime-mover) view does. Working in an overdamped Langevin system on a one-dimensional two-well landscape and a corrected corridor geometry, we find that the horizon knob is real and kinetically visible—engine first-passage times across a corridor decrease monotonically as τ grows—yet the engine is thermodynamically indistinguishable from equilibrium: it carries zero probability current, and at each fixed τ it is, by the conservativeness of the overdamped causal force, exactly a Boltzmann distribution in the effective potential U_eff(x, τ) = −T_c S_c(x, τ). The engine is therefore a τ-tunable equilibrium, not an irreducible non-equilibrium engine. We further find engine transport is drift-dominated (first-passage scaling exponent α ≈ 1) rather than diffusive (α ≈ 2), so the scaling fingerprint alone cannot exclude a “disguised reward.” A rotational positive control with broken detailed balance confirms that our observables do detect genuine non-equilibrium—nonzero current and direction-dependent first passage—when it is present. We conclude that in the conservative, overdamped, single-coordinate regime the entropic horizon knob leaves no irreducible kinetic fingerprint, and we identify the non-conservative, multi-dimensional regime—where the causal force can have nonzero curl and sustain steady currents—as the only setting in which a genuine entropic engine could exist. The result is a clean, falsifiable negative, obtained and hardened under multi-agent adversarial review.",
    ],
  },
  {
    slug: "system-prompt-framing-entropy-regime-switching",
    doi: "10.5281/zenodo.18810911",
    title: "System Prompt Framing Induces Attention-Dependent Entropy Regime Switching in Transformer Token Generation",
    authors: ["Anthony J. Vasquez Sr."],
    status: "Preprint",
    pages: 18,
    // The paper's own data statement names this repository.
    repo: "github.com/templetwo/liminal-k-ssm",
    abstract: [
      "We present a systematic study of how system prompt framing modulates token-level Shannon entropy during language model inference. Across three experimental phases totaling 3,830 inference runs, we orthogonalize two prompt factors—relational presence (R), which frames generation as collaborative inquiry, and epistemic openness (E), which licenses uncertainty and exploration—and measure their individual and joint effects on next-token probability distributions. Phase 1 (900 runs across 6 models at 3 parameter scales) establishes that the co-creative condition (R+E+) produces elevated entropy relative to controls, with effect sizes scaling from negligible at 0.5B parameters (d = 0.13, NS) to large at 7B+ (d > 1.0) across four architectures. Phase 2 (2,000 runs, 8 conditions, 5 architectures) decomposes the effect via a 2×2 factorial: the R×E interaction is superadditive on two of three responsive transformers (+0.19, +0.21) but absent in a pure state-space model (Falcon3-Mamba-7B; −0.04), consistent with the hypothesis that cross-factor binding requires the attention mechanism. Appending safety constraint language to the co-creative frame suppresses the effect on transformers (d = 0.85–1.22) but not on the SSM (d = 0.22, NS). Phase 3 (930 runs, 5-factor response surface) confirms agonist-antagonist classifications on a single model. Baseline and analytical controls are statistically indistinguishable across all architectures (d < 0.10). We release all data, code, and prompts.",
    ],
  },
];

export const papers = sources
  .map((p) => {
    const record = publications.find((r) => r.doi === p.doi);
    if (!record) throw new Error(`Paper ${p.slug} has no entry in data/publications.json: ${p.doi}`);
    return {
      ...p,
      date: record.date,
      license: record.license,
      licenseNote: record.license_note,
      pdf: `/papers/${p.slug}.pdf`,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export type Paper = (typeof papers)[number];

export function getPaper(slug: string): Paper | undefined {
  return papers.find((p) => p.slug === slug);
}
