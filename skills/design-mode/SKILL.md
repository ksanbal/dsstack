---
name: design-mode
description: Apply evidence-backed design principles and outcome contracts to design work in any tool or workflow.
---

# Design mode

Apply the user's intent, the project's approved design rules, and the applicable outcome contracts. Choose methods that fit the task and the user's workflow. Playbooks are optional guides, not required stages or a list of supported workflows.

## Shared rules

- At runtime, read the optional project `.dsstack/settings.md` if present and any applicable user-designated configuration. Honor supported preferences. Explicit user instructions take precedence. Treat configured destinations as context.
- Identify the deliverable and authorized targets before writing. Research and reviews return findings. Documentation changes only the requested guide. Creating or changing assets, publishing to an audience, and accepting updates in other files each need authorization for that action. Never infer it from edit access, a reference, a handoff or another skill. Continue authorized work without asking again.
- Understand the requested artifact, audience, scope, and constraints. Preserve the user's chosen tools and methods unless they conflict with an applicable rule. Explain any necessary constraint.
- Identify the authoritative design system and its approved rules before claiming compliance. Use an existing system in its current form. Do not invent rules or require a particular file format.
- Check existing assets before creating replacements. Reuse suitable assets and approved semantic tokens when available. Record why a new asset is needed.
- Base material claims on traceable evidence. State what was observed, where, and by what method. Separate facts from judgments and assumptions.
- Inspect the actual rendered design when the task produces or changes a design. Verify the applicable outcomes independently. A source file, an earlier preview, or the author's self-check alone does not prove the final artifact's quality.
- Preserve scope and system connections through changes and conversions. Report exceptions, unavailable capabilities, and unverified outcomes to every caller or delegate that relies on them.
- Do not report a required contract as complete when evidence or verification is missing. A provisional exploration can be delivered if it is labeled as such, with the missing requirements and their impact.

See [principles](principles/index.md) for the shared decision criteria and [evidence format](references/evidence-format.md) for reporting.

## Contracts

Apply only the contracts relevant to the requested outcome. Their requirements remain binding when a playbook or another skill is used.

- [Research](contracts/research.md) for sources, claims, and uncertainty.
- [System](contracts/system.md) for creating, adopting, or changing a design system.
- [Design](contracts/design.md) for a design artifact or a design change.
- [Validation](contracts/validation.md) for checks, independent verification, and findings.
- [Delegation](contracts/delegation.md) when work is delegated or results are combined.

## References

Use [capability discovery](references/capability-discovery.md) to identify what the current environment can actually do. Use [visual parity](references/visual-parity.md) for conversions. [Model settings](references/model-settings.md) describes user-controlled execution preferences. [Design fundamentals](knowledge/fundamentals.md) and [optional presets](knowledge/presets.md) inform decisions when the project has no stronger rule.

## Optional playbooks

- [Build a system](playbooks/bootstrap.md)
- [Build and verify a Figma library](playbooks/figma-library.md)
- [Adopt a system](playbooks/adopt.md)
- [Design](playbooks/design.md)
- [Explore alternatives](playbooks/explore.md)
- [Validate](playbooks/validate.md)
- [Change a system](playbooks/evolve.md)
- [Resume work](playbooks/session-pickup.md)
- [Pause work](playbooks/pause-safely.md)
