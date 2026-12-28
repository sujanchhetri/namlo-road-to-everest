// Small helpers for the text on screen.
export const num = (n: number) => n.toLocaleString('en');
export const fmt = (t: number) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
