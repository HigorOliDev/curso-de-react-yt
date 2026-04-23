import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DetalhesTarefa from './paginas/DetalhesTarefa.jsx';
import EditarTarefa from './paginas/EditarTarefa.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

let router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/detalhes",
    Component: DetalhesTarefa,
  },
  {
    path: "/editar",
    Component: EditarTarefa,
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
