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
      <div role="alert" className="max-w-container mx-auto w-full px-5 sm:px-8 pt-14 pb-20 md:pt-24">
        <h1 className="type-page">This page didn&apos;t load</h1>
        <p className="type-lead muted mt-5 max-w-[52ch]">
          The site may have just been updated, or your connection dropped. Reloading usually fixes it.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="btn btn-solid mt-8">
          Reload page
        </button>
      </div>
    );
  }
}
