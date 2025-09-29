//?islogged in login page if not logged in
//load chat room if not

import { useState } from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'
import FriendsSidebar from '../../components/FriendsSidebar/FriendsSidebar'

export default function ChatRoom() {
 //load friends once you start page and put here, use to populate sidebar
  const [friends, setFriends] = useState([])
  const [authenticated, setAuthenticated] = useState(false)

  return (
    <>
    { authenticated ? (
      <FriendsSidebar />
    ) : (
      <LoginForm setAuthenticated={setAuthenticated} />
    )
    }
    </>
  )
}