import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Suggessions() {
  const [suggessions,setsuggessions]=useState([])
  const [dummy,setdummy]=useState(0)
      useEffect(()=>{
          axios.get("https://appsail-50029366797.development.catalystappsail.in/suggessions").
          // fetch("https://3q1p4148-3000.inc1.devtunnels.ms/suggessions").
          then((data)=>setsuggessions(data.data)).
          catch((err)=>console.log(err))
      },[dummy])
      async function handleDelete(id,name,pic){
        try{
          const follow={"id":id,"username":name,"profile_picture":pic}
          await fetch('https://appsail-50029366797.development.catalystappsail.in/followers',{
            method:'POST',
            headers:{
              "Content-Type":'application/json',
            },
            body:JSON.stringify(follow)
          })
          await fetch(`https://appsail-50029366797.development.catalystappsail.in/suggessions/${id}`,{
            method:'DELETE',
            headers: {
              'Content-Type': 'application/json'
            }}).then(
            setdummy(!dummy),
            alert("followed")
          )
        }
        catch(e){
          console.log(e.message)
        }
      }
  return (
    <div className='w-60 mt-3 pt-3'>
    <div className='d-flex gap-3 align-items-center mb-4'>
      <img className='rounded-circle profile' src="/assets/mee.webp" alt="" />
      <div className='d-flex flex-column'>
        <p className='mb-0'><strong>itz_me_sithes</strong></p>
        <p className='text-secondary mb-0'>sithes_war10</p>
      </div>
      <p className='text-primary ms-auto'>Switch</p>
    </div>
    <div className='d-flex gap-3 justify-content-between'>
      <p><strong className='text-secondary'>Suggested for you</strong></p>
      <p><strong>See all</strong></p>
    </div>
    <div className='d-flex flex-column gap-3'>
      {
        suggessions.map((p)=>
          <div key={p.id} className='d-flex gap-3 align-items-center'>
              <img className='rounded-circle profile' src={p.profile_picture} alt="" />
              <div className='d-flex flex-column'>
                <p className='mb-0'><strong>{p.username}</strong></p>
                <p className='text-secondary mb-0'>Suggested for you</p>
              </div>
              <p className='text-primary ms-auto btn'  onClick={()=>handleDelete(p.id,p.username,p.profile_picture)}>Follow</p>
          </div>
      )
    }
    </div>
    </div>
  )
}

export default Suggessions