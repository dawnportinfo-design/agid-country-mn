# agid-country-mn

AGID country repository for Mongolia (MN).

## Status

- Generated from parent repository: `AGID`
- Country pack contract: `agid-postal-country-pack-v0.1`
- Generated at: `2026-07-23T08:23:39.938Z`
- Publication status: `draft`
- Postal lookup and delivery claims: disabled

## Scope

This repository owns reviewable country-specific address structure, source metadata,
postal and AGID status, normalization and rendering policy, quality gates, and
synthetic conformance fixtures. AGID core owns the common graph, identifier
semantics, privacy gates, and cross-country conformance contract.

The link and synchronization rules are recorded in `agid-core-compatibility.json`.

## Data Boundary

The repository may contain generated metadata and synthetic fixtures. It must not
contain raw personal addresses, recipient records, private coordinates, private keys,
witness material, proof secrets, bulk postcode mappings, carrier route data, or heavy
GIS extracts. Reference external material by source, license, version, and content hash.

## Layout

- `manifest.json`: country ownership, release boundary, and required roles.
- `agid-core-compatibility.json`: parent AGID contract and synchronization rules.
- `sources.json` and `DATA_LICENSES.md`: source and reuse boundary.
- `quality-gates.json`: publishability and privacy gates.
- `data/agid-postal-country-pack.json`: safe generated country pack.
- `fixtures/conformance.json`: synthetic vectors only.
- `scripts/verify.mjs`: dependency-free local validation.

## Maintenance

1. Update country-specific rules or source metadata in AGID.
2. Regenerate this scaffold through the parent AGID repository.
3. Review the country-repository diff independently.
4. Run `npm test` before release.

This repository does not authorize a real postcode lookup, address autofill, or
delivery decision until source rights, versioning, coverage, and correction gates
are explicitly accepted.
