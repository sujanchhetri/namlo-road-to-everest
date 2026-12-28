// The apps have no browser bar to come back with, so there an outside link is shown as plain text. A web page opens it in a new tab.
export function plainLinks(root: ParentNode) {
  for (const a of root.querySelectorAll<HTMLAnchorElement>('a.out')) {
    if (window.__TAURI__) a.replaceWith(a.textContent!.includes('.com') ? a.textContent! : `${a.textContent}: ${a.href}`);
    else { a.target = '_blank'; a.rel = 'noopener'; }
  }
}
