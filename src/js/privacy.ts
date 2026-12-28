// The apps have no browser bar to come back with, so there the outside link is shown as plain text.
if (window.__TAURI__) for (const a of document.querySelectorAll<HTMLAnchorElement>('a.out')) a.replaceWith(a.textContent!.includes('.com') ? a.textContent! : `${a.textContent}: ${a.href}`);
