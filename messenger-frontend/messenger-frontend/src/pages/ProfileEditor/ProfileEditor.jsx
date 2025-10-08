import { useState } from "react";

export default function ProfileEditor() {
    const [screenname, setScreenname] = useState('');
    const [age, setAge] = useState()
    const [bio, setBio] = useState('')
    const [pic, setPic] = useState()
    const [uploadMessage, setUploadMessage] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const apiUrl = import.meta.env.VITE_API_LINK;

    const handleFileChange = (event) => {
            setSelectedFile(event.target.files[0]);
    };

    const handleUpload = async () => {
            if (!selectedFile) {
                setUploadMessage('Please select a file first!');
                return;
            }

            const formData = new FormData();
            formData.append('file', selectedFile);

            try {
                const response = await fetch('http://localhost:5000/upload', {
                    method: 'POST',
                    body: formData,
                });

                const data = await response.json();
                setUploadMessage(data.message);
            } catch (error) {
                console.error('Frontend upload error:', error);
                setUploadMessage('Error uploading file.');
            }
    };
    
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
                <label htmlFor="pic">Upload profile pic:</label>
                <input id='pic' name='pic' type="file" onChange={handleFileChange} />
                <button onClick={handleUpload}>Upload pic</button>
                {uploadMessage && <p>{uploadMessage}</p>}

                <button className="submitBtn" type="submit">Update details</button>
            </form>
    </>
    )
}