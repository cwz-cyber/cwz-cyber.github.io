---
name: step-assembly-review
description: Review STEP assembly relations from source using direct annotation, independent A/B labeling, adjudication, and optional human reference confirmation modes.
---

# STEP Assembly Review

Use the mode assigned by the registry entry or task. All modes use original STEP entity chains as evidence, preserve occurrence-level records, and keep agent judgments distinct from human truth.

## Modes

### Direct source annotation (`step-assembly-relation-annotator`)

Create a traceable annotation from the raw STEP file, independently of parser predictions and OCCT output. Trace each relevant assembly-use record through parent/child product definitions and naming chains. Record entity IDs, source locators, endpoint identities, direction, relation existence, and name resolution separately. Re-open annotations from the raw file before finalizing.

### Independent Labeler A / Labeler B

Run each labeler as a separate agent execution with a separate output directory. Provide only the original STEP file, integrity rules, and annotation protocol. Do not expose parser outputs, prior annotations, the other labeler's report, expected counts, or benchmark summaries before labels are frozen. Record any accidental exposure and do not claim full blinding when it occurred.

### Adjudicator

Use a separate execution. Receive the raw STEP file and disputed row IDs only. First make an independent source-based judgment with locators; only after saving it may the adjudicator compare A/B rationales. Resolve only what the source supports; preserve `unclear` otherwise. Never substitute majority vote for source evidence.

### Human reference confirmation (optional)

Human review is a distinct record, not a prerequisite for completing agent review. Use it only when a human-confirmed reference set is required. Record the person's identity or approved pseudonym, review date, rows, decisions, corrections, and source locators. Without this layer, describe outputs as agent annotations/consensus, not human gold or ground truth.

## Evidence and output

1. Read `AGENTS.md`, `docs/research-integrity.md`, and `docs/agent-review-protocol.md`. Record the STEP path, byte count, SHA-256, schema identifiers when present, and actual execution identity/time.
2. Work from complete source entity records. Preserve every assembly occurrence and duplicate use; create any deduplicated named-pair view only as a separately documented derivative.
3. Label each claim `supported`, `refuted`, or `unclear`; unknown values remain `null`. Keep endpoint identity, direction, relation existence, and name resolution distinct, with evidence entity IDs and stable line/byte locators.
4. Save outputs under a new `data/processed/agent_reviews/<batch>/` directory. Do not overwrite source files or earlier reports. Validate with `python3 src/research_review.py validate --report <review.json>` when the report matches the repository schema; document any schema mismatch.
5. Follow the repository review protocol for fingerprints, execution identity, unresolved items, limitations, and `performance_conclusion_eligible=false`.

For parser evaluation, freeze annotations first. Compare against a separately human-confirmed reference set only when one exists; otherwise report agent agreement/coverage, not accuracy against human truth. Report occurrence-level and deduplicated-pair metrics separately, include unresolved rows and coverage, and do not use a parser's own entity family as its sole oracle.
