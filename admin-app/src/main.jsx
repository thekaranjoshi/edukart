import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, HashRouter } from 'react-router';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../shared/theme.css';
import './index.css';
import App from './App';
import store from './store';
import { isDemo } from './urlConfig';

// GitHub Pages only serves files, so the demo keeps the route after a "#"
const Router = isDemo ? HashRouter : BrowserRouter;
const routerProps = isDemo ? {} : { basename: import.meta.env.BASE_URL };

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <Router {...routerProps}>
        <App />
      </Router>
    </Provider>
  </React.StrictMode>
);
