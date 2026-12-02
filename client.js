/**
 * Client half of the XP sidebar skin.
 *
 * The Better Sidebar is already token-themed: it reads the host `--dsw-alias-*`
 * palette, which dsh-xp-luna repaints to the Luna values (`--dsw-alias-bg-base`
 * becomes #ECE9D8), so the panel is beige before this plugin does anything.
 * What the panel still lacks is XP chrome: square corners, a grooved separator
 * under the tab strip, beveled toolbar buttons, and 16px beveled scrollbars.
 *
 * This stylesheet adds only that layer. It deliberately does not repaint any
 * surface token: `--dsw-alias-bg-base` alone feeds 22 consumers inside the
 * sidebar bundle (pane root, HTML/PDF editor frames, the upload drop mask, the
 * sticky group header), so overriding it turns inner surfaces see-through.
 *
 * Scope:
 *   [data-sidebar-right-panel]  host right column
 *   [data-dsh-better-sidebar]   sidebar docked against body
 * `[data-dsh-panel-host]` is deliberately excluded: it is a fixed,
 * viewport-sized layer, not the panel.
 *
 * dsh-xp-luna is light-only and tears its own tokens down in dark mode, so this
 * layer is mounted only while the skin is active and un-mounted otherwise.
 */
window.__ModuleLoader__.load({
  id: 'dsh-xp-sidebar-skin',
  factory(require) {
    const SCOPE = ':is([data-sidebar-right-panel], [data-dsh-better-sidebar])';

    const CSS = `
${SCOPE} {
  /* The skin's own palette, with literals only as a fallback. */
  --xpsb-hi: var(--xp-hi, #ffffff);
  --xpsb-lo: var(--xp-lo, #aca899);
  --xpsb-lo2: var(--xp-lo-2, #716f64);
  --xpsb-face: var(--xp-face, #ece9d8);
  --xpsb-face2: var(--xp-face-2, #e3dfd0);

  font-family: var(--dsh-font-family-text, var(--dsh-font-family-text-default,
    Tahoma, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif));
}

/* ---- Square corners on chrome only ----------------------------------
   Rows and cards are <button> elements here, so this never targets them. */
${SCOPE} :is([role="tab"], [role="menu"], [role="menuitem"], [role="dialog"],
  input, textarea, select, [class*="_tabBar"]) {
  border-radius: 0 !important;
}

/* ---- Grooved separator under the tab strip and the tree search ------ */
${SCOPE} [class*="_tabBar"],
${SCOPE} [class*="_editorTreeSearch"] {
  box-shadow: inset 0 -1px 0 var(--xpsb-lo), inset 0 -2px 0 var(--xpsb-hi);
}

/* ---- Toolbar buttons: flat until hover, then a raised bevel ----------
   Restricted to the small icon controls so file rows keep the skin's own
   hover fill. */
${SCOPE} :is([class*="_headerAction"], [class*="_scmActions"] button,
  [class*="_toggleButton"], [class*="_tabBar"] button):hover:not(:disabled) {
  background-color: var(--xpsb-face2);
  box-shadow:
    inset 1px 1px 0 var(--xpsb-hi),
    inset -1px -1px 0 var(--xpsb-lo);
}
${SCOPE} :is([class*="_headerAction"], [class*="_scmActions"] button,
  [class*="_toggleButton"], [class*="_tabBar"] button):active:not(:disabled) {
  box-shadow:
    inset 1px 1px 0 var(--xpsb-lo),
    inset -1px -1px 0 var(--xpsb-hi);
}

/* ---- XP scrollbars: beige thumb, grooved track ---------------------- */
${SCOPE} ::-webkit-scrollbar {
  width: var(--dsh-scrollbar-width, 16px);
  height: var(--dsh-scrollbar-width, 16px);
}
${SCOPE} ::-webkit-scrollbar-track {
  background: var(--xpsb-face2);
  box-shadow: inset 1px 1px 0 var(--xpsb-lo);
}
${SCOPE} ::-webkit-scrollbar-thumb {
  background: var(--xpsb-face);
  border: none;
  border-radius: 0;
  box-shadow:
    inset 1px 1px 0 var(--xpsb-hi),
    inset -1px -1px 0 var(--xpsb-lo2);
}
${SCOPE} ::-webkit-scrollbar-thumb:hover {
  background: var(--xp-hi-2, #f7f5ec);
}
${SCOPE} ::-webkit-scrollbar-corner {
  background: var(--xpsb-face2);
}
`;

    /** The XP skin is light-only and removes its tokens in dark mode. */
    function skinIsActive() {
      if (document.body.hasAttribute('data-ds-dark-theme')) return false;
      const face = getComputedStyle(document.body).getPropertyValue('--xp-face');
      return face.trim() !== '';
    }

    function mount() {
      for (const stale of document.querySelectorAll('style[data-xp-sidebar-skin]')) stale.remove();
      const element = document.createElement('style');
      element.dataset.plugin = 'dsh-xp-sidebar-skin';
      element.dataset.xpSidebarSkin = '';
      element.textContent = CSS;
      document.head.append(element);
      return element;
    }

    return {
      inject: [],
      apply(ctx) {
        ctx.effect(() => {
          let element = null;
          const sync = () => {
            const wanted = skinIsActive();
            if (wanted && element === null) element = mount();
            if (!wanted && element !== null) {
              element.remove();
              element = null;
            }
          };
          sync();
          // The skin writes its tokens inline on <body> while it boots and
          // clears them when the scheme turns dark.
          const observer = new MutationObserver(sync);
          observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['style', 'class', 'data-ds-dark-theme'],
          });
          return () => {
            observer.disconnect();
            if (element !== null) element.remove();
          };
        });
      },
    };
  },
});
