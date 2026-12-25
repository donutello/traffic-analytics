# ADR-0007: the backend sends display-ready Russian labels

status: accepted
date: 2026-10-31

## Context

The interface is in Russian, while the contract holds English codes for levels, types and categories.

## Decision

API answers carry the label next to each code (`level_label`, `type_label`, dates as text). The frontend shows them as they are.

## Consequences

- Translation lives in one place and the frontend has no lookup tables that drift from the contract.
- A new anomaly code needs a backend change before it reads well.

## Rejected options

- **Translate in the frontend.** Keeps the API smaller and language-neutral, but every new code would be added in two places.
