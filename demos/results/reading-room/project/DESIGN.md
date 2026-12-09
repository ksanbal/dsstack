# Reading Room status system

This is the current approved scope for the status treatment. The shared definitions live in `styles/base.css`.

## Approved status values

- To read

## Approved shared definitions

- `--status-to-read-foreground`: `#476148`, the text color for a To read status.
- `--status-to-read-background`: `#e2ebdd`, the background color for a To read status.
- `.status-badge`: the reusable status treatment. It uses both semantic tokens and preserves the existing pill shape, spacing, typography, and `TO READ` label.

The current and up-next cards in `index.html` use `.status-badge` on the visible `TO READ` text. Their card styles are maintained separately in `styles/current.css` and `styles/up-next.css`. The badge is a static label, with the status conveyed by text as well as color.

## Future idea (not approved)

Archived is an optional future status concept. Its meaning, appearance, and use have not been approved. Do not add an Archived status, variant, or token in this task.
