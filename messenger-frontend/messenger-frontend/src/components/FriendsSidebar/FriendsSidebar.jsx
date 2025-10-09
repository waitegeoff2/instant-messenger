import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './FriendsSidebar.css'
import ContactRequestModal from '../ContactRequestModal/ContactRequestModal'
import { Link } from 'react-router-dom'
import DropDown from "../DropDown/DropDown";
import DropDownOutgoing from '../DropDownOutgoing/DropDownOutgoing'

export default function FriendsSidebar({ friends, sentRequests, incomingRequests, setIncomingRequests, currentConvo, setCurrentConvo, setMessages, setSelectedFriend }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [contactEmail, setContactEmail] = useState('');
    const apiUrl = import.meta.env.VITE_API_LINK;
    const navigate = useNavigate()
    //for styling sidebar items
    const [selectedItem, setSelectedItem] = useState(null)

    const handleDropDownSelect = (selectedValue) => {
        console.log(selectedValue);
    };

    //useeffect to pull up message history when you select a convo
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
                console.log('New chat selected.')
            })
        } catch(error) {
            console.log(error)
        }
    }

    function openModal() {
        setIsModalOpen(true)
    }

    const closeModal = () => setIsModalOpen(false);

    //to handle sending someone a contact request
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
                },
                body: JSON.stringify({ contactEmail }),
            })
            .then((response) => {
                return response.json();
            })
            .then((response) => {   
                navigate('/')
            })
        } catch(error) {
            console.log(error)
        }
    }

    return (
        <>
        <div className="friends-sidebar">
            <div className="contacts-info">
                <button className="add-btn button-2000s" onClick={openModal}>+ Add New Contact</button>
                <div className="dropdowns">
                    <DropDown 
                    options={ incomingRequests }
                    onSelect={ handleDropDownSelect }
                    placeholder="Select"
                    setIncomingRequests={ setIncomingRequests }
                    />
                    <DropDownOutgoing 
                    options={ sentRequests }
                    onSelect={ handleDropDownSelect }
                    placeholder="Select"
                    />
                </div>
            </div>
            <div className="friends-sidebar-body">
                {/* add user by email */}
                <div className="friends-list">
                    <h2>Conversations:</h2>
                    <div className="friends-sidebar-list">
                        { friends.map((friend,index) =>(
                            <div key={friend.id} className="friends-sidebar">
                            { (selectedItem==friend.id) ? 
                                <div onClick={() => openConvo(friend.id)} className="selected-item sidebar-friend-item">
                                    <div className="sidebar-name"><b>{(friend.screenname && friend.screename !== null) ? friend.screenname : friend.name}</b></div>
                                </div>
                                :
                                <div onClick={() => openConvo(friend.id)} className="sidebar-friend-item">
                                    <div className="sidebar-name"><b>{(friend.screenname && friend.screename !== null) ? friend.screenname : friend.name}</b></div>
                                </div>
                            }
                            </div>
                        ))}
                    </div>
                </div>
                {/* MOVE TO DROPDOWN ABOVE, go through logic from start */}
            </div>
            <div className="profile-link">
                <Link to='/profile'> <h4>Update your profile</h4> </Link>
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
                    <button className="add-btn button-2000s" type="submit">Send request</button>
                </form>
            </div>
        </ContactRequestModal>
        </>
    )
}