import './NavBar.css'
import { Link } from 'react-router-dom'
import gsn from '../../assets/msn.png'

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
            <div className="nav-bar">
                <div className="nav-links">
                    <div className="left-links">
                        {/* { authenticated && <Link to='/profile'> <h4>Update your profile</h4> </Link> } */}
                    </div>
                    <div className="main-title">
                       <Link to='/'> <img className='gsn-logo' src={gsn} alt="" /> </Link>
                    </div>
                    <div className="right-links">
                        { authenticated && <button className='button-2000s logOutBtn' onClick={handleLogOut}>Log Out</button> }
                        {/* ADD DYNAMIC LOGIC FOR LOGIN/OUT */}
                        {/* {user ? ( <button className='logOutBtn' onClick={handleLogOut}>Log Out</button> ) : ( <Link to ="login">Login</Link> ) } */}
                    </div>
                </div>
            </div>
        </>
    )
}