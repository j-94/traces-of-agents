# Traces of Agents

Agent work should leave usable traces, not just chat transcripts.

This repo packages a small proof set around a simple claim:

```text
agent work
-> compact trace packet
-> evidence / gate / receipt
-> recombination into decisions, patches, talks, and essays
```

The public thesis is intentionally bounded: traces of agents are not hidden
chain-of-thought, model-weight learning, or autonomous production reliability.
They are compact, inspectable records of work that future agents and humans can
reuse.

## Why This Exists

Most agent output disappears into prose. A useful trace keeps the parts that can
compound:

- the original intent
- the route or surface used
- the candidate change
- the gate or claim boundary
- the evidence handle
- the receipt or next reusable state

That turns a long chat into a small cognitive packet. Once work is packetized,
it can be searched, recombined, scored, expanded into patch cards, or rendered
as a blog/talk outline.

## Core Model

```text
S + Delta + C -> S'
```

Where:

- `S` is the current state.
- `Delta` is the proposed change.
- `C` is the control field: evidence, rollback, risk, route, and claim boundary.
- `S'` is the admitted state after a gate and receipt.

For public writing, the same structure becomes:

```text
trace corpus
-> proof cards
-> recombination matrix
-> article / talk / demo
-> claim-boundary pass
```

## Proof Packets

The proof set lives in [`proofs/claims.json`](proofs/claims.json). Each claim is
small on purpose:

- `claim`: what can be said
- `status`: how strong the evidence is
- `evidence`: local source handles used to recover the claim
- `boundary`: what the claim does not prove
- `public_use`: how the claim can appear in a blog or talk

Run the validator:

```bash
node scripts/validate-proof.mjs
```

The validator is deliberately in-memory: it loads the packets, checks shape and
claim boundaries, builds a compact recombination graph, and exits without
calling network services or depending on the original private traces.

## Fast Public Story

**Talk title:** Traces of Agents: From Chat Logs to Cognitive Packets

**One-liner:** Agent intelligence compounds when work is captured as gated,
receipted trace packets that can be recombined into future action.

**Main arc:**

1. Chat transcripts are too large and too lossy to be the operating memory.
2. Agent traces should keep intent, route, delta, gate, evidence, and receipt.
3. Compact cards can accelerate bounded decisions and patch planning.
4. Receipts and claim boundaries keep the story honest.
5. Recombination turns prior work into blogs, patches, product decisions, and
   future evals.

## Claim Boundary

Allowed:

- local proof packaging for trace reuse
- bounded evidence that compact cards speed route/plan generation
- a public narrative for trace-based agent memory and recombination

Not allowed:

- production autonomy
- model-weight learning
- universal retrieval superiority
- proof that traces alone improve real-world task performance
- proof that patch cards produce correct code without execution and tests

