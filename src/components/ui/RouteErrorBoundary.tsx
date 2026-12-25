import React from 'react';
import { PageLoadError } from '../../lib/lazyNamed';

interface State {
  error: Error | null;
}

/**
 * Catches render errors and page files that still fail after lazyNamed's retry and
 * reload, so the header, footer and navigation keep working. Remount it per route with `key`.
 */
export class RouteErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error('Page failed to render:', error);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const loadFailed = error instanceof PageLoadError;
    return (
      <main style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '140px 16px 80px', textAlign: 'center', fontFamily: 'var(--font-body)' }}>
        <div style={{ maxWidth: 480 }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark-navy)', margin: '0 0 12px' }}>{loadFailed ? 'This page didn’t load.' : 'Something went wrong on this page.'}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '0 0 24px' }}>
            {loadFailed
              ? 'Your connection may have dropped, or the site was just updated. Reloading usually fixes it.'
              : 'Reload the page to try again. If it keeps happening, please contact us.'}
          </p>
          {import.meta.env.DEV && (
            <pre style={{ margin: '0 0 24px', padding: 14, borderRadius: 10, background: '#fdecef', color: '#8f1230', fontSize: 13, textAlign: 'left', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
              {String(error.cause ?? error)}
            </pre>
          )}
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ height: 46, padding: '0 22px', border: 0, borderRadius: 999, background: 'var(--color-primary)', color: '#fff', font: 'inherit', fontWeight: 600, cursor: 'pointer' }}
          >
            Reload page
          </button>
        </div>
      </main>
    );
  }
}
