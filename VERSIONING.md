# Public Evidence Versioning

The public evidence release version describes the benchmark and research package. It is not the semantic version of the Einvoi SaaS product.

## Rules

- `v1.0.0` is the first frozen France evidence package.
- `v1.1.0` adds a separate controlled compatibility corpus without redefining the existing `v1.0.0` benchmark oracle.
- `v1.2.0` expands that compatibility corpus and publishes a separate pinned
  XSD/Schematron/BR-FR oracle without changing historical v1.0.0 or v1.1.0 artifacts.
- A future `v2.0.0` is required for a material benchmark methodology or oracle change.

The living `main` branch may evolve. Tags and GitHub Releases are versioned
citation surfaces and must not be moved or rewritten. GitHub-enforced
immutability is claimed only when the repository setting and release API report
it. The historical v1.0.0 release predates that enforcement and remains
preserved without rewriting.
