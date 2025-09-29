import { useState } from "react";

export default function FriendsSidebar({ friends }) {
    const [email, setEmail] = useState('');
    //accept friends prop
    //ADD FRIEND MODAL

    //new contact (eventually this will be triggered by person accepting it)
    function addContact(e) {
        e.preventDefault()

        //if validation form returns true, continue with submission
        fetch(`http://localhost:3000/contact/addfriend`, { 
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }), 
        })
        .then((response) => {
            return response.json();
        })
        .then((response) => { 
            console.log(response)
            
            // navigate('/');
        })
        .catch((err) => {
            console.log(err);
        });
    }

    return (
        <>
        {/* add user by email */}
        <form className="create-form" onSubmit={addContact}>
                <div >
                    <label htmlFor="request">Contact Email:</label>
                    <input
                    className="request"
                    type="email"
                    id="request"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    />
                </div>
                <button type="submit">Send Contact Request</button>
            </form>
        <div className="friends-list">
            {/* {
                friends.map(friends)
            } */}
        </div>
        </>
    )
}