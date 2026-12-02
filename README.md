# XP sidebar skin

Gives the Better Sidebar panel the Windows XP chrome of the XP Luna skin: square corners, beveled controls, hover bevels and beige XP scrollbars.

![XP sidebar](assets/screenshot-1.png)

## What it does

Adds the layer the theme tokens cannot express to the sidebar shell: a beveled tab strip, hover-only raised icon buttons, and XP scrollbars. It changes no behavior, layout or data.

## Install

```sh
dsh plugin --profile web add dsh-xp-sidebar-skin
```

Requires both the **XP Luna theme** and the **Better Sidebar** plugin. When the theme is not active (or the host is in dark mode), the skin unloads itself and leaves no stray highlights.

## Notes

- Only the sidebar shell is styled; editor syntax highlighting, the terminal and Mermaid previews are out of scope.
- The font comes from the host's `--dsh-font-family-text`, so Chinese fallbacks survive.

## License

MIT. See [LICENSE](LICENSE).
