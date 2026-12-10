import React from 'react';

export default class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <main role="alert" style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', padding: 24, textAlign: 'center', fontFamily: 'sans-serif' }}>
        <h1>Something went wrong</h1>
        <p>The page could not be displayed. Reload to try again.</p>
        <button onClick={() => window.location.reload()}>Reload page</button>
      </main>;
    }
    return this.props.children;
  }
}
