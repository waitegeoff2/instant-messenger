//?islogged in login page if not logged in
//load chat room if not

import { useState } from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'

export default function ChatRoom() {
 //load friends once you start page and put here, use to populate sidebar
  const [friends, setFriends] = useState([])

  return (
    <>
      <LoginForm />
    </>
  )
}