import { useState, useEffect, useRef } from "react"
import "./DropDown.css"

export default function DropDown({ incomingRequests, onSelect, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const dropdownRef = useRef(null);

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

    return (
        <div className="dropdown" ref={dropdownRef}>
            <button className="dropdown-toggle" onClick={toggleDropdown}>
                Contact requests
                <span className="dropdown-arrow">{isOpen ? '▲' : '▼'}</span>
            </button>
            {isOpen && (
                <ul className="dropdown-menu">
                {incomingRequests.map((request) => (
                    <li className="request-item" key={request.id}>
                        {/* ORDER HORIZONTALLY WITH SMALL BUTTONS */}
                        <div className="sidebar-name">Contact request from: {request.requestfrom.name}</div>
                        <button onClick={() => addContact(request.requestfrom.id, request.id)}>Accept</button>
                        {/* ONCLICK: Delete request */}
                        <button>Deny</button>
                    </li>
                    // <li
                    // key={request.id}
                    // onClick={() => handleOptionClick(request)}
                    // >
                    // {request.requestfrom.name}
                    // </li>
                ))}
                </ul>
            )}
        </div>
    )
}