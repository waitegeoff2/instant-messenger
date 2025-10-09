import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar/NavBar';

export default function App() {
    const [authenticated, setAuthenticated] = useState(false)

  return (
    <>
      <NavBar authenticated={authenticated} setAuthenticated={setAuthenticated} />
      <Outlet context={{ authenticated, setAuthenticated }}  />
    </>
  )
}
