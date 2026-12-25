# ADR-0006: the data contract is Pydantic models that both sides import

status: accepted
date: 2026-10-17

## Context

Road modules and backend exchange files (ADR-0004). The format must be easy to write from pandas and checked before import.

## Decision

`contract/models.py` is the single source of truth; `docs/contract.md` explains it. The hourly series is CSV, everything else is JSON. A contract change needs the approval of the backend owner and every affected analyst.

## Consequences

- A wrong set is caught by `python -m contract.validate` in CI.
- Renaming or removing a field means changing the import and every module together.

## Rejected options

- **JSON Schema.** Works with any language, but both sides are Python and the models are shorter and give clearer errors.
- **Parquet.** Smaller and typed, but binary: no readable diffs.
