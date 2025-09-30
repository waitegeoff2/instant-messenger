import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar/NavBar';

export default function App() {
    const apiUrl = import.meta.env.VITE_API_LINK;
    const [userLoggedIn, setUserLoggedIn] = useState(false)
    const [authenticated, setAuthenticated] = useState(false)
    // const [user, setUser] = useState(null);
    // const [triggerJwt, setTriggerJwt] = useState(null);


  //   useEffect(() => {
  //   //take jwt out of local storage
  //   const token = localStorage.getItem('jwtToken');
  //   if (token) {
  //     //use jwt to make a fetch request to server
  //     fetch(`${apiUrl}/userinfo`, {
  //       method: 'GET',
  //       headers: {
  //           'Authorization': `Bearer ${token}`
  //       },
  //     })
  //     .then((response) => response.json())
  //     .then((response) => {
  //       //server responds with data about the user extracted from JWT
  //       setUser(response.userData)
  //     })
  //     .catch((error) => {
  //         console.error("Token fetch failed", error);
  //         localStorage.removeItem("jwtToken"); 
  //   });
  //   } else {
  //     console.log('no token')
  //     setUser(null)
  //   }
  // }, [triggerJwt]);

  return (
    <>
      <NavBar authenticated={authenticated} setAuthenticated={setAuthenticated} />
      <Outlet context={{ authenticated, setAuthenticated }}  />
    </>
  )
}
