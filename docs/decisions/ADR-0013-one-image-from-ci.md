# ADR-0013: what is deployed is one container image built by CI

status: accepted
date: 2026-12-25

## Context

The app is Python plus a built frontend, and the server that runs it installs nothing.

## Decision

CI builds one OCI image from `Containerfile`, checks that it answers and publishes it. A server runs that image.

## Consequences

- What runs is what was tested, on any machine with Podman.
- Every change needs a CI run before it can be deployed.

## Rejected options

- **Copy files and packages to the server.** No registry and no image build, but the result depends on the machine that assembled it.
