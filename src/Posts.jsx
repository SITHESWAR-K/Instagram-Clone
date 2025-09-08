import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Links } from 'react-router-dom'

function Posts() {
    const [post,setpost]=useState([])
    // const [Updated,setUpdated] = useState(0)
    useEffect(()=>{
        axios.get("https://appsail-50029366797.development.catalystappsail.in/posts").
        // fetch("https://3q1p4148-3000.inc1.devtunnels.ms/posts").
        // then((data)=>{ return data.json()}).
        then((data)=>setpost(data.data)).
        catch((err)=>console.log(err))
    },[post]) 
    
    function handleOnChange(id, liked,likes) {
        // const updatedPost = post.find(p => p.id === id);
        // const newPost = { ...updatedPost, liked: !liked ,likes_count:(liked)?likes-1:likes+1};
        // setpost(prev =>
        //   prev.map(p =>
        //     p.id === id ? newPost : p
        //   )
        // );
        axios.patch(`https://appsail-50029366797.development.catalystappsail.in/${id}`,{   //have to touch
            liked : !liked,
            likes_count:(liked)?likes-1:likes+1
            // liked : false,
            // likes_count : likes +1
        })
          .then(() => {console.log("Updated");})
          .catch(err => console.error(err));
        //   setUpdated(!Updated)
      }
      
    return(
        <div className='px-lg-5 '>{
            <div className='d-flex flex-column gap-5 justify-content-center align-items-center container px-lg-5 '>
                {post.map((p)=>
                        <div key={p.post_id} className='d-flex flex-column gap-2 w-100 w-lg-25 mx-lg-5 px-lg-5'>
                            <div className='d-flex gap-3' > 
                                <img className='rounded-circle profile' src={p.user.profile_picture}></img>
                                <p><strong>{p.user.username}</strong></p>
                                <i className="bi bi-three-dots ms-auto me-0"></i>
                            </div>
                            <div key={p.post_id}>
                                <img className='w-100 h-100' src={p.image_url} alt="" />
                            </div>
                            <div className='d-flex gap-2 '>
                                <i onClick={()=>handleOnChange(p.id,p.liked,p.likes_count)}key={p.id}  className={`bi ${p.liked ? "bi-heart-fill" : "bi-heart"}`}
                                style={{ color: p.liked ? "red" : "white", cursor: "pointer" }}></i>
                                <i className="bi bi-chat"></i>
                                <i className="bi bi-send"></i>
                                <i className="bi bi-bookmark ms-auto me-0"></i>
                            </div>
                            <div>
                                <strong><p className='mb-0'>{p.likes_count} Likes</p></strong> 
                            </div>
                            <div className='d-flex gap-3'>
                                <strong><p>{p.user.username}</p></strong>
                                <p className='text-truncate'>{p.caption}</p> 
                            </div>
                        </div>
                )}
            </div>
        }
        </div>
    )
}
export default Posts
//npx json-server -p 3000 -w db/db.json   to run the json db