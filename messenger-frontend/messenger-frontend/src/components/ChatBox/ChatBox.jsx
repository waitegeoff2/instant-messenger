//box that pulls up beside list of friends on click
//box with send button and convo input

import { useState } from "react"
import './ChatBox.css'

//pulls up incoming/outgoing messages, puts in an array, order chronologically, display
//add to on send

export default function ChatBox({ currentConvo, setCurrentConvo, currentUserDetails, messages, selectedFriend }) {
    const [messageContent, setMessageContent] = useState('')
    const apiUrl = import.meta.env.VITE_API_LINK;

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
                setMessageContent('')
                //TRIGGER A RERENDER
            })
        } catch(error) {
            console.log(error)
        }
    }

    return (
        <div className="chat-box"> 
        {/* LOADING OR */}
            <h2>{currentUserDetails.name}'s chat</h2>
            <div className="message-box">
                {/* MAP MESSAGES */}
                    {/* DIV message list */}
                        {/* if messageid==friendid (css class that flexes it to the end) */}
                        {/* else (no css class and it just flexes to the front) */}
                    {/* /DIV */}
            </div>
        {/* /LOADING */}
            <div className="message-inputs">
                <form onSubmit={handleSubmit}>
                    <textarea
                        id="messageContent"
                        name="messageContent"
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        rows="5" // Optional: specify the number of visible text lines
                        cols="50" // Optional: specify the visible width of the text area
                    />
                    <button className="button-2000s" type="submit">Send</button>
                </form>
            </div>
        </div>
    )
}