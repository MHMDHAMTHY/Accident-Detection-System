import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/* Bootstrap CSS */
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

/**
 * Entry Point
 * Renders the App component into the DOM root element.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
