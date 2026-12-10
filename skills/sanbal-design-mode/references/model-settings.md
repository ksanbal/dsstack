# Model and execution preferences

Model settings are user preferences, not a required workflow. Discover existing settings and available capabilities before applying defaults. Honor explicit user instructions, platform limits, and the current permission boundaries.

At runtime, read the optional project `.dsstack/settings.md` if present and any applicable user-designated configuration. Honor available preferences; explicit user instructions take precedence. Do not assume the host loads these files automatically.

Preferences can specify a model and reasoning effort for research, system design, design, lint, and review. They can also specify whether delegation is allowed, a parallelism or reasoning budget, and the desired verification depth. The environment determines which models, effort levels, and delegation features actually exist. Do not claim a setting was applied without confirming it.

If the user wants starting suggestions, consider high effort for research, system design, design, and review, and low effort for lint. These are optional suggestions, not required settings. Choose models only from those the current environment actually supports.

Project context can identify approved rules, system locations, target artifacts, and tool preferences. A preferred tool does not prohibit another tool when the user authorizes it. Store settings only when requested or when the user has authorized setup. Use the project's existing configuration convention when one exists. Do not require a specific configuration file or format.

When a preferred setting is unavailable, report the effective choice and its limits. Never silently substitute an unverified model, invent model availability, or bypass a required independent check.
