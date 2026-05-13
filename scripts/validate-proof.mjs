import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const claimsPath = join(root, "proofs", "claims.json");
const cardPath = join(root, "proofs", "recombination-card.json");

const claimsDoc = JSON.parse(readFileSync(claimsPath, "utf8"));
const card = JSON.parse(readFileSync(cardPath, "utf8"));

const failures = [];

if (claimsDoc.schema !== "traces-of-agents.claims.v0") {
  failures.push("claims schema mismatch");
}

if (!Array.isArray(claimsDoc.claims) || claimsDoc.claims.length === 0) {
  failures.push("claims list is empty");
}

for (const claim of claimsDoc.claims ?? []) {
  for (const field of ["id", "claim", "status", "boundary", "public_use"]) {
    if (!claim[field] || typeof claim[field] !== "string") {
      failures.push(`${claim.id ?? "unknown"} missing ${field}`);
    }
  }
  if (!Array.isArray(claim.evidence) || claim.evidence.length === 0) {
    failures.push(`${claim.id ?? "unknown"} missing evidence`);
  }
  for (const item of claim.evidence ?? []) {
    if (!item.label || !item.handle || !item.notes) {
      failures.push(`${claim.id ?? "unknown"} has incomplete evidence item`);
    }
  }
  if (/production autonomy|SWE-bench proof|model-weight learning/i.test(claim.claim)) {
    failures.push(`${claim.id} overclaims in claim text`);
  }
}

if (card.schema !== "traces-of-agents.recombination_card.v0") {
  failures.push("recombination card schema mismatch");
}

if (card.gate?.decision !== "admit") {
  failures.push("recombination card is not admitted");
}

const graph = {
  nodes: [
    "trace corpus",
    "proof cards",
    "recombination matrix",
    "blog/talk artifact",
    "claim boundary"
  ],
  edges: [
    ["trace corpus", "proof cards"],
    ["proof cards", "recombination matrix"],
    ["recombination matrix", "blog/talk artifact"],
    ["claim boundary", "blog/talk artifact"]
  ]
};

if (failures.length) {
  console.error("Proof validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(JSON.stringify({
  ok: true,
  claims: claimsDoc.claims.length,
  admitted_card: card.intent,
  in_memory_graph: graph
}, null, 2));

