import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

/** Keeps the navigation and footer usable if a page fails to load or render. */
export class PageErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="flex flex-col items-center text-center gap-4 px-4 py-20">
        <h1 className="font-display text-[28px] md:text-[36px] text-ink-black">This page didn&apos;t load</h1>
        <p className="text-on-surface-variant text-[16px] max-w-md">
          The site may have just been updated, or your connection dropped. Reloading usually fixes it.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="bg-primary text-on-primary font-label font-bold text-[14px] px-6 py-3 wiggly-border hard-shadow-sm"
        >
          Reload page
        </button>
      </div>
    );
  }
}
