import { useState } from "react";
import './FriendsSidebar.css'
import ContactRequestModal from '../ContactRequestModal/ContactRequestModal'
import { Link } from 'react-router-dom'
import DropDown from "../DropDown/DropDown";

export default function FriendsSidebar({ friends, sentRequests, incomingRequests, currentConvo, setCurrentConvo, setMessages, setSelectedFriend }) {
    const [email, setEmail] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [contactEmail, setContactEmail] = useState('');
    //for setting the current convo and making visible
    const apiUrl = import.meta.env.VITE_API_LINK;


    //for styling sidebar items
    const [selectedItem, setSelectedItem] = useState(null)

    //accept friends prop
    //ADD FRIEND MODAL

    const handleDropDownSelect = (selectedValue) => {
    console.log('Selected fruit:', selectedValue);
  };

    //useeffect to pull up friends
    async function openConvo(contactId) {
        const token = localStorage.getItem('jwtToken');
        //for styling
        setSelectedItem(contactId)
        //set currentconvo to the user you are going to send messages to
        setCurrentConvo(contactId)
        //pull up messages between this user and the userId. AND details about that friend
        try {
            await fetch(`${apiUrl}/chat/messages/${contactId}`, { 
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }, 
            })
            .then((response) => {
                return response.json();
            })
            .then((response) => { 
                console.log(response.messagedetails.messageHistory)
                console.log(response.messagedetails.friendDetails)
                setSelectedFriend(response.messagedetails.friendDetails)
                setMessages(response.messagedetails.messageHistory)
                console.log('Chat selected.')
            })
        } catch(error) {
            console.log(error)
        }
    }

    //new contact (eventually this will be triggered by person accepting it)
    async function addContact(senderId, requestId) {
        console.log(senderId)
        //PUT THIS INTO THE REQ BODY BELOW AND UPDATE THE ROUTE TO USE IDS 
        const token = localStorage.getItem('jwtToken');
        console.log(token)
        try {
            //if validation form returns true, continue with submission
            await fetch(`${apiUrl}/contact/addfriend`, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ senderId, requestId }), 
            })
            .then((response) => {
                return response.json();
            })
            .then((response) => { 
                console.log(response)
                //TRIGGER A NEW RENDER
                // navigate('/');
            })
        } catch(error) {
            console.log(error)
        }
    }

    //functions for contact request modal

    function openModal() {
        setIsModalOpen(true)
    }

    const closeModal = () => setIsModalOpen(false);

    async function handleRequest(e){
        closeModal()
        const token = localStorage.getItem('jwtToken');
        e.preventDefault();
        try {
            await fetch(`${apiUrl}/contact/request`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
                // Add any other necessary headers, e.g., Authorization tokens
                },
                body: JSON.stringify({ contactEmail }),
            })
            .then((response) => {
                return response.json();
            })
            .then((response) => {   
                console.log(response)
            })
        } catch(error) {
            console.log(error)
        }
    }

    console.log(incomingRequests)
    return (
        <>
        <DropDown 
        incomingRequests={incomingRequests}
        onSelect={handleDropDownSelect}
        placeholder="Select"
        />
        <div className="friends-sidebar-body">
            <Link to='/profile'> <h4>Update your profile</h4> </Link>
            {/* add user by email */}
            <button onClick={openModal}>Add a New Contact</button>
            <div className="friends-list">
                <h2>Conversations:</h2>
                <div className="friends-sidebar-list">
                    { friends.map((friend,index) =>(
                        <div key={friend.id} className="friends-sidebar">
                        { (selectedItem==friend.id) ? 
                            <div onClick={() => openConvo(friend.id)} className="selected-item sidebar-friend-item">
                                <div className="sidebar-pic">Profile pic</div>
                                <div className="sidebar-name">{friend.name}</div>
                            </div>
                            :
                            <div onClick={() => openConvo(friend.id)} className="sidebar-friend-item">
                                <div className="sidebar-pic">Profile pic</div>
                                <div className="sidebar-name">{friend.name}</div>
                            </div>
                        }
                        </div>
                    ))}
                </div>
            </div>
            {/* move these to drop downs */}
            <div className="incoming-requests">
                <h2>Your incoming contact requests:</h2>
                { incomingRequests.map((request, index) =>(
                    <div key={request.id} className="request-item">
                        <div className="sidebar-name">{request.requestfrom.name}</div>
                        <button onClick={() => addContact(request.requestfrom.id, request.id)}>Accept</button>
                        {/* ONCLICK: Delete request */}
                        <button>Deny</button>
                    </div>
                ))}
            </div>
            <div className="pending-requests">
                <h2>Your outgoing contact requests:</h2>
                { sentRequests.map((request, index) =>(
                    <div onClick={openConvo} key={request.id} className="request-item">
                        <div className="sidebar-name">{request.requestto.name}</div>
                    </div>
                ))}
            </div>
        </div>
        <ContactRequestModal isOpen={isModalOpen} onClose={closeModal}>
            <div className="contact-request-section">
                <h2>Add a New Contact</h2>
                <form className="request-form" onSubmit={handleRequest}>
                    <div className="high-score-input">
                        <label htmlFor="name">Contact email:</label>
                        <input 
                            type="text"
                            id='contactEmail' 
                            name='contactEmail'
                            placeholder="aaa@aaa.com"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            required
                        />
                     </div>
                    <button type="submit">Send request</button>
                </form>
            </div>
        </ContactRequestModal>
        </>
    )
}