import './NavBar.css'
import { Link } from 'react-router-dom'
import gsn from '../../assets/msn.png'

export default function NavBar({ authenticated, setAuthenticated }) {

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
                        {/* links on left side of page if necessary */}
                    </div>
                    <div className="main-title">
                       <Link to='/'> <img className='gsn-logo' src={gsn} alt="" /> </Link>
                    </div>
                    <div className="right-links">
                        { authenticated && <button className='button-2000s logOutBtn' onClick={handleLogOut}>Log Out</button> }
                    </div>
                </div>
            </div>
        </>
    )
}