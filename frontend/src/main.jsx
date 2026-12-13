import React from 'react';import{createRoot,hydrateRoot}from'react-dom/client';import{BrowserRouter}from'react-router-dom';import App from'./App';import{AuthProvider}from'./context/AuthContext';import'./style.css';
const root=document.getElementById('root');
let initialData={};
const bootstrap=document.getElementById('mondevisa-prerender-data');
if(bootstrap){try{initialData=JSON.parse(bootstrap.textContent||'{}')}catch{console.error('MondeVisa prerender data could not be read.')}}
const application=<React.StrictMode><BrowserRouter><AuthProvider><App initialData={initialData}/></AuthProvider></BrowserRouter></React.StrictMode>;
if(root.hasChildNodes())hydrateRoot(root,application);else createRoot(root).render(application);
