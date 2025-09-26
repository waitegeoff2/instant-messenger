//?islogged in login page if not logged in
//load chat room if not

import { useState } from 'react'
import SignUpForm from '../../components/SignUpForm/SignUpForm'

export default function Register() {
 //load friends once you start page and put here, use to populate sidebar
  const [friends, setFriends] = useState([])

  return (
    <>
      <SignUpForm />
    </>
  )
}