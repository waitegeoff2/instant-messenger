import { useState, useRef, useEffect } from "react"
import './ChatBox.css'
import gsn from '../../assets/msn.png'

export default function ChatBox({ currentConvo, setCurrentConvo, currentUserDetails, messages, setMessages, selectedFriend }) {
    const [messageContent, setMessageContent] = useState('')
    const apiUrl = import.meta.env.VITE_API_LINK;
    const messageScrollRef = useRef(null); // Ref for the element to scroll to
    const userProfilePic = `${apiUrl}${currentUserDetails.profilepic}`
    
    const scrollToBottom = () => {
        messageScrollRef.current?.scrollIntoView();
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]); // Re-scroll whenever messages change

    //handle sending a message in chat
    async function handleSubmit(e) {
        e.preventDefault()
        const token = localStorage.getItem('jwtToken');

        //add message to db
        try {
            await fetch(`${apiUrl}/chat/newmessage`, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ currentConvo, messageContent }), 
            })
            .then((response) => {
                return response.json();
            })
            .then((response) => { 
                console.log(response)
                //set local state variable for instant update. Data was saved to db too
                setMessages((prevMessages) => [...prevMessages, { content: messageContent }]);
                console.log(messageContent)
                setMessageContent('')
            })
        } catch(error) {
            console.log(error)
        }
    }

    return (
        <div className="chat-box"> 
        {/* LOADING OR */}
        { selectedFriend ?
            <div className="receive-msg-section">
                <div className="message-big-box">
                    <div className="to-header"><b> To: { selectedFriend && (selectedFriend.screenname === null ? selectedFriend.name : selectedFriend.screenname )}</b></div>
                    <div className="message-item">                    
                        <div className="message-box">
                            { messages.map((message) => (
                                <div key={message.id} className="chat-item">
                                { (message.senderId==selectedFriend.id) ?
                                    <div key={message.id} className="message-in-box friend-message">
                                        <span className="message-context"><b>{selectedFriend && selectedFriend.screenname} says:</b></span>
                                        <div className="message-content">{message.content}</div>
                                    </div>
                                    :
                                    <div key={message.id} className="message-in-box your-message">
                                        <span className="message-context"><b>{currentUserDetails.screenname === null ? currentUserDetails.name : currentUserDetails.screenname} says:</b></span>
                                        <div className="message-content">{message.content}</div>
                                    </div>
                                }
                                </div>
                            ))}
                        </div>
                        <div ref={messageScrollRef} />
                    </div>
                </div>
                <div className="friend-pic">
                    <img className="profile-pic" src={ selectedFriend ? (selectedFriend.profilepic === null ? gsn : `${apiUrl}${selectedFriend.profilepic}`) : gsn } alt="The chat recipient's profile picture" />
                </div>
            </div>
            :
            <div className="receive-msg-section">
                <div className="message-big-box">
                    <div className="to-header"><b> To: { selectedFriend && (selectedFriend.screenname === null ? selectedFriend.name : selectedFriend.screenname )}</b></div>
                    <div className="message-item">                    
                        <div className="message-box">
                            <h2>Select a conversation to chat</h2>
                        </div>
                        <div ref={messageScrollRef} />
                    </div>
                </div>
                <div className="friend-pic">
                    <img className="profile-pic" src={ selectedFriend ? (selectedFriend.profilepic === null ? gsn : `${apiUrl}${selectedFriend.profilepic}`) : gsn } alt="The chat recipient's profile picture" />
                </div>
            </div>
        }
        {/* /LOADING */}
            <div className="send-msg-section">
                <div className="message-inputs">
                    <form className="send-form" onSubmit={handleSubmit}>
                            <textarea
                                className="send-textarea"
                                id="messageContent"
                                name="messageContent"
                                value={messageContent}
                                onChange={(e) => setMessageContent(e.target.value)}
                                rows="5" //rows in text area
                                cols="50" // width
                            />
                            <button className="msg-send-btn button-2000s" type="submit">Send</button>
                    </form>
                </div>
                <div className="your-pic">
                    <img className="profile-pic" src={userProfilePic==='http://localhost:3000null' ? gsn : userProfilePic} alt="Your profile picture." />
                </div>
            </div>
        </div>
    )
}