import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux'; // Library untuk menghubungkan React & Redux
import { store } from './store/redux/store'; // Path ke file store yang kamu buat tadi
// ----------------------------

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* --- BUNGKUS APP DENGAN PROVIDER --- */}
    <Provider store={store}>
      <App />
    </Provider>
    {/* ----------------------------------- */}
  </React.StrictMode>
);

reportWebVitals();