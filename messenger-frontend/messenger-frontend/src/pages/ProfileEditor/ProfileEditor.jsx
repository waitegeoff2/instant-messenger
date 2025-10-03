import { useState } from "react";

export default function ProfileEditor() {
    const [screenname, setScreenname] = useState('');
    const [age, setAge] = useState()
    const [bio, setBio] = useState('')
    const [pic, setPic] = useState()
    const apiUrl = import.meta.env.VITE_API_LINK;

    
    async function handleSubmit(e) {
        e.preventDefault()
        const token = localStorage.getItem('jwtToken');

        //if validation form returns true, continue with submission
        fetch(`${apiUrl}/profile/update`, { 
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ screenname, age, bio }), 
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
        {/* <h1>Your Profile</h1>
        <h2>{}</h2> */}
        <h1>Update your profile</h1>
        <form className="registration-form" onSubmit={handleSubmit}>
                <label htmlFor="name">Screen Name:</label>
                <input 
                    type="text"
                    id='screenname' 
                    name='screenname'
                    placeholder="Your username"
                    value={screenname}
                    onChange={(e) => setScreenname(e.target.value)}
                    required
                />
                <label htmlFor="name">Age:</label>
                <input 
                    type="number"
                    id='age' 
                    name='age'
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                />
                <label htmlFor="name">Bio:</label>
                <input 
                    type="text"
                    id='bio' 
                    name='bio'
                    placeholder="Enter a short bio."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                />
                
                <button className="submitBtn" type="submit">Update details</button>
            </form>
    </>
    )
}