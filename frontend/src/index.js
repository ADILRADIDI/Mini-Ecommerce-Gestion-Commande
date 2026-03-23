/**
 * Main React Application
 * 
 * TODO (Ayoub):
 * 1. Setup React Router for navigation
 * 2. Create Redux store configuration
 * 3. Setup authentication context/Redux state
 * 4. Create layout components (Header, Footer, Sidebar)
 * 5. Connect Redux to application
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
