import { useState } from 'react'
import { Outlet } from 'react-router-dom'


export default function App() {
  const apiUrl = import.meta.env.VITE_API_LINK

  return (
    <>
      <Outlet />
    </>
  )
}
