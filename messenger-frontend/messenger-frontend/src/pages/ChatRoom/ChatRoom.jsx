//?islogged in login page if not logged in
//load chat room if not

import { useState, useEffect, useContext } from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'
import FriendsSidebar from '../../components/FriendsSidebar/FriendsSidebar'
import ChatBox from '../../components/ChatBox/ChatBox'
import { useOutletContext } from 'react-router-dom'

export default function ChatRoom() {
 //load friends once you start page and put here, use to populate sidebar
  const [friends, setFriends] = useState([])
  const { authenticated, setAuthenticated } = useOutletContext()
  const [error, setError] = useState()
  const apiUrl = import.meta.env.VITE_API_LINK;

  useEffect(() => {
        const token = localStorage.getItem('jwtToken');
        fetch(`${apiUrl}/chat`, { 
                method: 'GET',
                headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },     
        })
        .then((response) => {
        if (response.status >= 400) {
            throw new Error("server error");
        }
        return response.json();
        })
        .then((response) => {
            console.log(response.contacts)
            //GET FRIEND REQUESTS ON INITIAL LOAD (SEPARATE USEEFFECT???)
            setFriends(response.contacts)
            setAuthenticated(true)
            //set friends as an array of person's friends (names)
        })
        .catch((error) => setError(error))
    }, [authenticated]);

  return (
    <>
    { authenticated ? (
      <>
      <FriendsSidebar friends={friends} />
      <ChatBox />
      </>
    ) : (
      <LoginForm setAuthenticated={setAuthenticated} />
    )
    }
    </>
  )
}