
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Fatal Error: Root element not found in the DOM. Application cannot be mounted.");
}

const root = ReactDOM.createRoot(rootElement);

// Render the application within React's StrictMode for highlighting potential problems.
// This is a best practice for modern React development.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
