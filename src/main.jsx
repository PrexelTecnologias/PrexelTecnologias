import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './estilos.css'
import App from './App.jsx'
createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>)
