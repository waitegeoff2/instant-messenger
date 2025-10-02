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
  const [sentRequests, setSentRequests] = useState([])
  const [incomingRequests, setIncomingRequests] = useState([])
  //this is the user you selected
  const [currentConvo, setCurrentConvo] = useState()
  //these get pulled up when clicking on a convo. Current messages displayed on screen
  const [messages, setMessages] = useState([])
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
            console.log(response)
            setFriends(response.contacts.contacts)
            setIncomingRequests(response.requests.receivedRequests)
            setSentRequests(response.requests.sentRequests)
            setAuthenticated(true)
        })
        .catch((error) => setError(error))
    }, [authenticated]);

  return (
    <>
    { authenticated ? (
      <>
      <FriendsSidebar friends={friends} sentRequests={sentRequests} incomingRequests={incomingRequests} currentConvo={currentConvo} setCurrentConvo={setCurrentConvo} />
      <ChatBox currentConvo={currentConvo} setCurrentConvo={setCurrentConvo} />
      </>
    ) : (
      <LoginForm setAuthenticated={setAuthenticated} />
    )
    }
    </>
  )
}