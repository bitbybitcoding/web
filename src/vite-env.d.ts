/// <reference types="vite/client" />

interface Window {
  Tally?: {
    loadEmbeds: () => void;
  };
  /** Google tag, defined inline in index.html */
  gtag?: (...args: unknown[]) => void;
}
