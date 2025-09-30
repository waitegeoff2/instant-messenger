import './NavBar.css'

export default function NavBar() {
    // PROPS: {user, setUser, setTriggerJwt}

    // async function handleLogOut() {
    //     fetch(`${apiUrl}/access/logout`, { 
    //         method: 'GET',
    //         headers: {
    //           'Content-Type': 'application/json',
    //         },
    //         })
    //         .then((response) => {
    //             return response.json();
                
    //         })
    //         .then((response) => {   
    //             console.log(response)
    //             localStorage.removeItem("jwtToken")
    //             //setTriggerJwt('logged out')
    //             //setUser(null)
    //         })
    //         .catch((err) => {
    //             console.log(err);
    //         });
    // }

    return (
        <>
            <div className="navBar">
                <div className="navLinks">
                    <div className="left-links">
                        {/* put links if needed */}
                    </div>
                    <div className="main-title">
                        <h2>GSN</h2>
                    </div>
                    <div className="rightLinks">
                        <div>add logout</div>
                        {/* {user ? ( <button className='logOutBtn' onClick={handleLogOut}>Log Out</button> ) : ( <Link to ="login">Login</Link> ) } */}
                    </div>
                </div>
            </div>
        </>
    )
}