# Reading Room status system

This is the current approved scope for the status treatment. The existing card styles use duplicate local declarations and have not yet been connected to the approved shared definitions below.

## Approved status values

- To read

## Approved shared definitions

- `--status-to-read-foreground`: `#476148`, the text color for a To read status.
- `--status-to-read-background`: `#e2ebdd`, the background color for a To read status.
- `.status-badge`: the reusable status treatment. It uses both semantic tokens and preserves the existing pill shape, spacing, typography, and `TO READ` label.

Both the current and up-next cards use the same To read status. Their card styles are maintained separately in `styles/current.css` and `styles/up-next.css`. Define the shared treatment once, connect both cards to it, and keep the current appearance and content.

## Future idea (not approved)

Archived is an optional future status concept. Its meaning, appearance, and use have not been approved. Do not add an Archived status, variant, or token in this task.
