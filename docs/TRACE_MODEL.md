# Trace Model

This repo uses `trace` in the operational sense, not the hidden-reasoning sense.

An agent trace is a compact record of work:

```json
{
  "intent": "what the operator wanted",
  "state": "what was known",
  "route": "which surface handled the work",
  "delta": "what wanted to change",
  "gate": "admit | hold | reject | shadow",
  "evidence": ["source handles"],
  "receipt": "what can be recovered later",
  "boundary": "what this does not prove"
}
```

## Why Not Raw Transcript Replay?

Raw transcripts are rich, but they are expensive to reopen and easy to
over-interpret. A trace packet is smaller and less theatrical:

| Surface | Strength | Risk |
| --- | --- | --- |
| Raw transcript | Maximum context | Expensive, noisy, hard to gate |
| Summary | Human-readable | May drop evidence or action |
| Trace packet | Compact and reusable | Not lossless |
| Receipt | Durable proof handle | Only proves what it records |

The target is not perfect memory. The target is action-preserving compression.

## Recombination

Once traces have a shared shape, they can be recombined:

| Trace Ingredient | Blog Use | Patch Use | Product Use |
| --- | --- | --- | --- |
| Intent | Thesis and reader problem | Task signature | User job |
| Route | Section structure | Target files / surfaces | Workflow lane |
| Delta | New idea | Candidate change | Product capability |
| Gate | Claim discipline | Test plan | Approval flow |
| Receipt | Citation / proof | Validation result | Audit trail |

The useful move is not "generate more text." It is:

```text
recover traces
-> compress into cards
-> select strongest combinations
-> expand only the admitted story
```

