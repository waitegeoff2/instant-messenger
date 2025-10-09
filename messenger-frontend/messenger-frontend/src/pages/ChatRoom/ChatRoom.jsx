import { useState, useEffect } from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'
import FriendsSidebar from '../../components/FriendsSidebar/FriendsSidebar'
import ChatBox from '../../components/ChatBox/ChatBox'
import { useOutletContext } from 'react-router-dom'
import './ChatRoom.css'

export default function ChatRoom() {
  const { authenticated, setAuthenticated } = useOutletContext()
  const apiUrl = import.meta.env.VITE_API_LINK;
  //load friends once you start page and put here, use to populate sidebar
  const [currentUserDetails, setCurrentUserDetails] = useState('')
  const [friends, setFriends] = useState([])
  const [sentRequests, setSentRequests] = useState([])
  const [incomingRequests, setIncomingRequests] = useState([])
  //common loading state to share among components, ADD THIS LOGIC IN
  const [loading, setLoading] = useState(true)
  //details about the current chat you've selected
    //chat id
    const [currentConvo, setCurrentConvo] = useState()
    //message history between you both
    const [messages, setMessages] = useState([])
    //details about that contact
    const [selectedFriend, setSelectedFriend] = useState()
  const [error, setError] = useState()

  //fetch details to load initial chat page (users' friends, friend requests, and sent requests)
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
          setSelectedFriend(null)
          setIncomingRequests(response.requests.receivedRequests)
          setSentRequests(response.requests.sentRequests)
          setAuthenticated(true)
      })
      .catch((error) => setError(error))
  }, [authenticated]);

  //fetch details about the current user
  useEffect(() => {
      const token = localStorage.getItem('jwtToken');
      fetch(`${apiUrl}/chat/user`, { 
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
          setCurrentUserDetails(response)
      })
      .catch((error) => setError(error))
  }, [authenticated]);

  return (
    <>
    { authenticated ? (
      <>
      <div className="chat-page-body">
        <FriendsSidebar friends={friends} sentRequests={sentRequests} incomingRequests={incomingRequests} setIncomingRequests={setIncomingRequests} currentConvo={currentConvo} setCurrentConvo={setCurrentConvo} setMessages={setMessages} setSelectedFriend={setSelectedFriend} />
        <ChatBox currentConvo={currentConvo} setCurrentConvo={setCurrentConvo} currentUserDetails={currentUserDetails} messages={messages} setMessages={setMessages} selectedFriend={selectedFriend} />
      </div>
      </>
    ) : (
      <LoginForm setAuthenticated={setAuthenticated} />
    )
    }
    </>
  )
}