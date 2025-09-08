import React, { useEffect, useState } from 'react'
import Sidebarsm from './Sidebarsm'
import Sidebar from './Sidebar'
import axios from 'axios'
function Profile() {
    const [followers,setfollowers] = useState()
    useEffect(()=>{
        axios.get("https://appsail-50029366797.development.catalystappsail.in/followers").
        then(data=>setfollowers(data.data)).catch(e=>console.error(e))
    },[followers])
    const [popup,setPopup] = useState(false)
    const [dummy,setdummy]=useState(0)
    async function handleDelete(id,name,pic){
            try{
              const follow = {"id":id,"username":name,"profile_picture":pic}
              await fetch('https://appsail-50029366797.development.catalystappsail.in/suggessions',{
                method:'POST',
                headers:{
                  "Content-Type":'application/json'
                },
                body:JSON.stringify(follow)
              })
              await fetch(`https://appsail-50029366797.development.catalystappsail.in/followers/${id}`,{
                method:'DELETE',
                headers:{
                  "Content-Type":'application/json'
                }
              }).then(
                setdummy(!dummy),
                alert("unfollowed")
              )
            }
            catch(e){
              console.log(e.message)
            }
    }
  return (
    <>
        <div className='d-none d-lg-block d-md-block'>
            <Sidebar/>
        </div>
        <div className='d-block d-sm-none'>
            <Sidebarsm/>
        </div>
        {followers&&<div className='d-flex flex-row justify-content-center gap-3 pt-5'>
            <div className='d-none d-lg-block d-md-block'>
                <img className='rounded-circle profile-pic' src="/assets/mee.webp" alt="" />
            </div>
            <div className='d-block d-sm-none'>
                <img className='rounded-circle pic' src="/assets/mee.webp" alt="" />
            </div>
            <div className='d-flex flex-column gap-1' >
                <div className='d-flex flex-row justify-content-between'>
                    <p>itz_me_sithes_</p>
                    <button className='btn btn-secondary'>Edit profile</button>
                </div>
                <div className='d-flex flex-row gap-4'>
                    <p>0<span className='text-white-50'> post</span></p>
                    <p onClick={()=>setPopup(true)} >{followers.length}<span className='text-white-50'> followers</span></p>
                    <p>0<span className='text-white-50'> following</span></p>
                </div>
                <p>sithes_war10</p>
            </div>
        </div>}
        {popup && (
        <div className='popupStyle'>
          <button className='closeBtnStyle bg-light text-black' onClick={() => setPopup(false)}>X</button>
          {followers&&<div className='d-flex flex-column gap-3 bg rounded-3'>
            {
                followers.map((user)=> <div key={user.id} className='bg-light text-black rounded-3'>
                    <div className='bg-light text-black d-flex gap-3 p-2 rounded align-items-center'>
                        <img className='rounded-circle profile ' src={user.profile_picture} alt="" />
                        <p className='bg-light text-black mb-0'>{user.username}</p>
                        <button className='btn btn-danger ms-auto me-0 w-30 h-20 fs-8' onClick={()=>handleDelete(user.id,user.username,user.profile_picture)}>Remove</button>
                    </div>
                </div>
                )
            }
          </div>}
        </div>
      )}
    </>
  )
}

export default Profile