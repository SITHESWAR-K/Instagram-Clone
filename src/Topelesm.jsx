import React from 'react'

function Topelesm() {
  return (
    <div className='d-flex sticky-top justify-content-between ps-3 pt-3'>
        <img className='logo-text' src="src\assets\instagram-logo-text-white.png" alt="" />
        <div className='d-flex gap-2'>
            <i className="bi bi-heart">
            </i>
            <i className="bi bi-send position-relative">
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle text-bg-danger fs-7">11<span className="visually-hidden">unread messages</span></span>              
            </i>
        </div>
    </div>
  )
}

export default Topelesm