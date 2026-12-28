// Reads and writes what the browser remembers. Fails quietly where storage is blocked.
export const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
export const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
