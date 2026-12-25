// Just enough of a browser for the game's rules to run in Node, without any drawing.
const nothing = () => stub;
export const stub = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? [][Symbol.iterator] : k === 'length' ? 0 : k === 'matches' ? false : stub), set: () => true, apply: nothing, construct: nothing });
export const kept = {};                          // what localStorage holds
Object.assign(globalThis, {
  document: { getElementById: nothing, querySelector: nothing, createElement: nothing, createElementNS: nothing, addEventListener() {} },
  matchMedia: () => ({ matches: false }), addEventListener() {}, Image: stub, ResizeObserver: stub, DOMMatrix: stub, devicePixelRatio: 1,
  localStorage: { getItem: k => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); } },
});
