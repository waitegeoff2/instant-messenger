import './NavBar.css'
import { Link } from 'react-router-dom'

export default function NavBar({ authenticated, setAuthenticated }) {
    const apiUrl = import.meta.env.VITE_API_LINK;

    // PROPS: {user, setUser, setTriggerJwt}

    async function handleLogOut() {
        localStorage.removeItem("jwtToken")
        setAuthenticated(false)
        console.log('Logged out. Token removed.')
    }

    return (
        <>
            <div className="navBar">
                <div className="navLinks">
                    <div className="left-links">
                        {/* put links if needed */}
                    </div>
                    <div className="main-title">
                       <Link to='/'> <h2>GSN</h2> </Link>
                    </div>
                    <div className="rightLinks">
                        { authenticated && <button className='logOutBtn' onClick={handleLogOut}>Log Out</button> }
                        {/* ADD DYNAMIC LOGIC FOR LOGIN/OUT */}
                        {/* {user ? ( <button className='logOutBtn' onClick={handleLogOut}>Log Out</button> ) : ( <Link to ="login">Login</Link> ) } */}
                    </div>
                </div>
            </div>
        </>
    )
}