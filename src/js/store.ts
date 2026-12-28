// Reads and writes what the browser remembers. Fails quietly where storage is blocked.
export const read = (k: string): any => { try { return JSON.parse(localStorage.getItem(k)!); } catch { return null; } };
export const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
