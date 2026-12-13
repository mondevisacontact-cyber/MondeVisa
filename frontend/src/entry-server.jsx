import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

export function render(url, initialData) {
  return renderToString(
    <StaticRouter location={url}>
      <AuthProvider>
        <App initialData={initialData}/>
      </AuthProvider>
    </StaticRouter>,
  );
}
