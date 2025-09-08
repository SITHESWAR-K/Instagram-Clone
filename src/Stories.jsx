import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Stories() {
  const [story,setstory]=useState([])
      useEffect(()=>{
          fetch("https://appsail-50029366797.development.catalystappsail.in/storys").
          // fetch("https://3q1p4148-3000.inc1.devtunnels.ms/storys").
          then((data)=>{return data.json()}).
          then((data)=>setstory(data)).
          catch((err)=>console.log(err))
      },[])
  return (
    <div>
      {
        <div className='d-flex flex-row gap-3 mx-lg-5 px-2 overflow-x-auto story '>
            <div className='d-flex flex-column justify-content-center align-items-center gap-1'>
              <Link to={`/storys/0`}>
              {/* <Link to={`https://3q1p4148-5173.inc1.devtunnels.ms/storys/0`}> */}
              <div className='bord rounded-circle position-relative'>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-plus-circle-fill position-absolute bottom-0 end-0 rounded-circle" viewBox="0 0 16 16">
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3z"/>
                </svg>
                <img className='rounded-circle story_profile' src="/assets/mee.webp" alt="" />
              </div>
              </Link>
              <p className='size'>your story</p>
            </div>
          {
          story.map((p)=> (p.id>0)?
            <div key={p.id} className='d-flex flex-column justify-content-center align-items-center gap-1'>
              {/* <Link to={`https://3q1p4148-5173.inc1.devtunnels.ms/storys/${p.id}`}> */}
              <Link to={`/storys/${p.id}`}>
              <div className='bord rounded-circle'>
                <img className='rounded-circle story_profile' src={p.profile_picture} alt="" />
              </div>
              </Link>
              <p className='size'>{p.username}</p>
            </div>:null
          )}
        </div>

      }
      
    </div>
  )
}

export default Stories