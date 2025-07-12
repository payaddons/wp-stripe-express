import React from 'react';
import ErrorBoundary from '../components/ErrorBoundary';

export default (WrapComponent) => props => <div className="tab-content">
<ErrorBoundary>
  <WrapComponent {...props} />
</ErrorBoundary>
</div>;