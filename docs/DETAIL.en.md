# XP sidebar skin

Adds the XP texture of the Luna skin to the Better Sidebar panel. It changes no behavior, layout or data — only the visual layer.

## Why it exists

Better Sidebar already consumes the host's `--dsw-alias-*` theme tokens. dsh-xp-luna replaces the whole palette with Luna colors (`--dsw-alias-bg-base` is `#ECE9D8`), so the sidebar background has been beige for a while — there is no "flat panel that clashes with its surroundings" problem.

What is missing is the layer tokens cannot express: square tab corners, the beveled separator under the tab strip, small icon buttons that only rise on hover, and beige XP scrollbars.

## What it deliberately does not do

It does not repaint any surface token. `--dsw-alias-bg-base` alone has 22 consumers in the sidebar package, including the panel root, the HTML and PDF preview frames, the drop-upload overlay and the sticky group headers. Making it transparent would erase the overlay and let content show through the sticky headers.

It also leaves the selected row alone: selection uses the skin's own tokens, and forcing `#316AC5` would clash with the code area and highlight colors.

## Containers it applies to

- `[data-sidebar-right-panel]`: the host's right sidebar.
- `[data-dsh-better-sidebar]`: when it is docked to the body.

`[data-dsh-panel-host]` is excluded: it is a viewport-filling fixed layer, not the panel itself, and styling it would damage the chat area in floating mode.

## Following the theme switch

dsh-xp-luna is light-mode only and withdraws its tokens when the host switches to dark. This plugin watches `--xp-face` and `data-ds-dark-theme` on `<body>` and unloads itself as soon as the skin stops applying, so it never leaves a white highlight or beige scrollbars on a dark UI.

## Tunables

Changing the variables at the top of the stylesheet adjusts the texture without touching rules.

| Variable | Source | Purpose |
| --- | --- | --- |
| `--xpsb-hi` | `--xp-hi` | bevel highlight |
| `--xpsb-lo` | `--xp-lo` | bevel shadow |
| `--xpsb-face` | `--xp-face` | scrollbar thumb fill |

The font comes from the host's `--dsh-font-family-text`, so Chinese fallbacks survive when the UI is in Chinese.

## Known boundaries

Only the sidebar shell. Syntax highlighting inside editors, the terminal and Mermaid previews render independently and are out of scope.
