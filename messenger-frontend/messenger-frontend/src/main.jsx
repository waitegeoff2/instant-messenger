import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from "react-router";

import './index.css'
import App from './App.jsx'
import ChatRoom from './pages/ChatRoom/ChatRoom.jsx'
import Register from './pages/Register/Register.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/chatroom" replace /> },
      { path: '/chatroom', element: <ChatRoom /> },
      { path: '/register', element: <Register /> },
    ],
  },
  // {
  //   other top level routes
  // },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
