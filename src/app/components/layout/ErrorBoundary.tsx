import React from 'react';

type Props = { fallback?: React.ReactNode; onError?: (error: unknown) => void; children: React.ReactNode };

/** Without one of these, an error in any component makes React remove the whole page. */
export class ErrorBoundary extends React.Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    this.props.onError?.(error);
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
