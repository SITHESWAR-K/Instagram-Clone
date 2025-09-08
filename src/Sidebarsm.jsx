import React from 'react'
import { Link } from 'react-router-dom'

function Sidebarsm() {
  return (
    <div className='d-flex justify-content-between mx-1 px-2 fixed-bottom py-1'>
      <Link to="/" className="text-decoration-none">
        <div><i className="bi bi-house"></i></div>
      </Link>
      <div><i className="bi bi-search"></i></div>
      <div><i className="bi bi-plus-square"></i></div>
      <div><i className="bi bi-play-btn"></i></div>
      {/* <div><i className="bi bi-person-circle"></i></div> */}
      <div className='position-relative'>
      <Link to="/profile" className="text-decoration-none">
        <img className='rounded-circle profile' src="/assets\mee.webp"  alt="" />
       </Link>
        <span className="position-absolute bottom-0 start-50 translate-middle badge border border-light rounded-circle bg-danger p-1"><span className="visually-hidden"></span></span>
      </div>
    </div>
  )
}

export default Sidebarsm