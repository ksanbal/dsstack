---
name: setup
description: Configure dsstack preferences for the current agent and project without imposing a design tool or workflow. Use when the user asks to set up or change dsstack settings.
---

# Setup

Use [design-mode](../design-mode/SKILL.md) and [model settings](../design-mode/references/model-settings.md). Setup records preferences; it does not select a design workflow or make an unsupported host feature work.

1. Inspect the current host's documented capabilities and existing applicable settings. Identify any project design system, approved rules, target surfaces and stated user preferences. Leave unspecified choices unset.
2. Prepare the requested preferences: models and reasoning levels by role, delegation, parallelism, budget and verification preferences, as well as project context when known. Preserve higher-priority instructions and existing choices the user did not change. A tool preference is not a tool requirement.
3. Check each requested model, reasoning level and delegation option against what the host actually accepts. Use the host's inherited session settings where no confirmed override exists. Never invent a model, claim a preference is enforced, or silently substitute a different model or effort. Identify any unsupported or unverified choice.
4. If the user authorizes persistence, update the location they chose. An optional repository-local `.dsstack/settings.md` can record dsstack guidance; it is not a host configuration file and is not automatically loaded unless the host actually does so. Keep unrelated content, permissions and host configuration intact. If a location was not approved, present the prepared settings and ask where to save them rather than changing a global or project configuration. If persistence is not requested, return the settings without writing a file.
5. Read back changes that were made. Report the location, effective settings versus guidance, and anything the host cannot enforce. Do not alter hooks, install tools, or change credentials as a side effect of setup.

For projects that use Figma, record the designated library file and guide index when supplied. Identify reference files separately from the build destination. Later research-to-library and design requests can use these links without making the designer supply them again.
