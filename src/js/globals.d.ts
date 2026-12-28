// What the page may find around it: the app's bridge, the preview host, and the handle that main.ts leaves for tests.
import type { Game, Run } from './types.ts';
declare global {
  var __TAURI__: { core: { invoke(what: string): Promise<unknown> } } | undefined;
  interface Window {
    claude?: { hot?: { data?: Partial<Run> & { world?: number; stage?: number }; snapshot?(make: () => object): void; ready?(boot: (saved?: Partial<Run> & { world?: number; stage?: number }) => void): void } };
    namlo: { start: (world: number, stage?: number) => void; game: Game; [part: string]: unknown };
  }
}
