import { useState, useEffect, useRef } from "react"
import "./DropDown.css"
import { useNavigate } from "react-router-dom";

export default function DropDown({ options, onSelect, placeholder, setIncomingRequests }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const dropdownRef = useRef(null);
  const apiUrl = import.meta.env.VITE_API_LINK;
  const navigate = useNavigate();

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    onSelect(option.id);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
        return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

        // MOVE TO DROPDOWN
    async function addContact(senderId, requestId) {
        console.log(senderId)
        //PUT THIS INTO THE REQ BODY BELOW AND UPDATE THE ROUTE TO USE IDS 
        const token = localStorage.getItem('jwtToken');
        console.log(token)
        try {
            //if validation form returns true, continue with submission
            await fetch(`${apiUrl}/contact/addfriend`, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ senderId, requestId }), 
            })
            .then((response) => {
                return response.json();
            })
            .then((response) => { 
                console.log(response)
                navigate('/')
                //setIncomingRequests()
                // setIncomingRequests() SET THEM TO REMOVE THAT ITEM
                //trigger a new render here (SET STATE TO REMOVE THAT ITEM FROM )
            })
        } catch(error) {
            console.log(error)
        }


    }

    console.log(options)

    return (
        <div className="dropdown" ref={dropdownRef}>
            <button className="dropdown-toggle" onClick={toggleDropdown}>
                Contact requests
                <span className="dropdown-arrow">{isOpen ? '▲' : '▼'}</span>
                { options.length > 0 && <div className="notifications">{options.length}</div> }
            </button>
            {isOpen && (
                <ul className="dropdown-menu">
                {(options.length > 0) ? 
                options.map((request) => (
                    <li className="request-item" key={request.id}>
                        {/* ORDER HORIZONTALLY WITH SMALL BUTTONS */}
                        <div className="sidebar-name"><b>Contact request from:</b> {request.requestfrom.name}</div>
                        {/* GET THIS FUNCTION FROM OTHER PAGE AND TEST */}
                        <button className="button-2000s" onClick={() => addContact(request.requestfrom.id, request.id)}>Accept</button>
                        {/* ONCLICK: Delete request */}
                        <button className="button-2000s">Deny</button>
                    </li>
                    // <li
                    // key={request.id}
                    // onClick={() => handleOptionClick(request)}
                    // >
                    // {request.requestfrom.name}
                    // </li>
                ))
                :
                <div className="request-item">No requests.</div>
            }
                </ul>
            )}
        </div>
    )
}