import React from 'react'
import { Link } from 'react-router-dom'
function Sidebar() {
  return (
      <div className='m-4 p-2 position-fixed'>
        <img className='logo-text mb-4' src="src\assets\instagram-logo-text-white.png" alt="" />
        <div className='d-flex flex-column custom-gap'>
          <Link to='/' className='text-decoration-none'>
            <div><i className="bi bi-house"></i>Home</div>
          </Link>
            <div><i className="bi bi-search"></i>Search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-play-btn"></i>Reels</div>
            <div><i className="bi bi-chat"></i>Messages</div>
            <div><i className="bi bi-heart"></i>Notifications</div>
            <div><i className="bi bi-plus-square"></i>Create</div>
            <Link to="/profile" className="text-decoration-none">
              <div><i className="bi bi-person-circle"></i>Profile</div>
            </Link>
            <div><i className="bi bi-bounding-box-circles"></i>AI Studio</div>
            <div><i className="bi bi-threads"></i>Threads</div>
            <div><i className="bi bi-list"></i>More</div>
        </div>
    </div>
  )
}

export default Sidebar