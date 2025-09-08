import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function Viewstory() {
    const {id} = useParams()
    // console.log(id)
    const [story,setstory] = useState([])
    const Navigate = useNavigate()
    useEffect(()=>{
        axios.get(`https://appsail-50029366797.development.catalystappsail.in/storys/${id}`).
        // then((e)=>console.log(e.data)).
        // fetch(`https://3q1p4148-3000.inc1.devtunnels.ms/storys/${id}`).
        then((data)=>setstory(data.data)).
        catch((e)=>console.log(e))
    },[id])
    useEffect(() => {
      function handleKeyDown(e) {
        if (e.key === "ArrowRight") {
          (id >= 0 && id < 10) ? Navigate(`/storys/${Number(id)+1}`) : Navigate('/');

        } else if (e.key === "ArrowLeft") {
          (id > 0 && id <= 10) ? Navigate(`/storys/${Number(id)-1}`) : Navigate('/');
        }
      }
    
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [id]);
    // useEffect(()=>{
    //   setTimeout(()=>{(temp_id<10)?Navigate(`/storys/${temp_id++}`):Navigate('/')},5000)
    //   console.log(`tempid:${temp_id}`)
    //   console.log(`id:${id}`)
    // },[id]
    // )
  
  return (
    <div>
      {story?
      <div className='px-lg-3'>
         <div className='row align-items-center'> 
          <div className='d-none d-lg-block col-lg-4'>
            <div className='d-flex justify-content-end'> {/*left arrow */}
            {(id>0 && id<=10)?
              <Link to={`/storys/${Number(id)-1}`}>
               {/* <Link to={`https://3q1p4148-5173.inc1.devtunnels.ms/storys/${Number(id)-1}`}>  */}
                <i className="bi bi-arrow-left-circle-fill m-0"></i>
              </Link>:
              <Link to={'/'}>
              {/* <Link to={`https://3q1p4148-5173.inc1.devtunnels.ms`}> */}
                <i className="bi bi-arrow-left-circle-fill m-0"></i>
              </Link>
              }
            </div>
          </div>
          <div className='position-relative dvh-100 py-lg-3 col-lg-4 col-12'>
            <img className='h-100 w-100 rounded ' src={story.image} alt="story"/>
            {/*left arrow smallscreen*/}
            <div className='d-lg-none d-inline left-arrow bg-transparent'> 
            {(id>0 && id<=10)?
              <Link className='bg-transparent' to={`/storys/${Number(id)-1}`}>
              {/* <Link className='bg-transparent' to={`https://3q1p4148-5173.inc1.devtunnels.ms/storys/${Number(tid)-1}`}>  */}
                <i className="bi bi-arrow-left-circle-fill m-0 bg-transparent"></i>
              </Link>:
              <Link className='bg-transparent' to={`/`}>
              {/* <Link className='bg-transparent' to={`https://3q1p4148-5173.inc1.devtunnels.ms`}> */}
                <i className="bi bi-arrow-left-circle-fill m-0 bg-transparent"></i>
              </Link>
              }
          </div>
            <div className='position-absolute top-0 start-0 '> {/*top*/}
              <div className='d-flex gap-3 st mt-3 px-4 py-3 align-item-center'> 
                <img className='rounded-circle profile' src={story.profile_picture}></img>
                <p className='bg-transparent'><strong className='bg-transparent'>{story.username}</strong></p>
              </div>
            </div>
            <div className='d-flex position-absolute bottom-0 start-0 bg-transparent w-100 mb-3 pb-3 px-3 justify-content-around'>  {/*bottom*/}
              <i className="bi bi-chat bg-transparent m-0"></i>
              <input className='rounded-pill w-lg-75 w-50 bg-transparent border border-light input px-3' type="text" placeholder={`Reply to ${story.username}....`} />
              <i className='bi bi-heart bg-transparent m-0'></i>
              <i className="bi bi-send bg-transparent m-0"></i>
            </div>
           {/*right arrow small */}
            <div className='d-lg-none d-inline  right-arrow    bg-transparent '> 
              {(id>=0 && id<10)?
              <Link className='bg-transparent' to={`/storys/${Number(id)+1}`}>
              {/* <Link className='bg-transparent' to={`https://3q1p4148-5173.inc1.devtunnels.ms/storys/${Number(temp_id)+1}`}>  */}
                <i className="bi bi-arrow-right-circle-fill m-0 bg-transparent"></i>
              </Link>:
              <Link className='bg-transparent' to={`/`}>
              {/* <Link className='bg-transparent' to={`https://3q1p4148-5173.inc1.devtunnels.ms`}> */}
                <i className="bi bi-arrow-right-circle-fill m-0 bg-transparent"></i>
              </Link>
              }
            </div>
          </div>

          <div className='col-lg-4 d-none d-lg-block'>
            <div className=''>  {/*right arrow */}
              {(id>=0 && id<10)?
              <Link to={`/storys/${Number(id)+1}`}>
              {/* <Link to={`https://3q1p4148-5173.inc1.devtunnels.ms/storys/${Number(temp_id)+1}`}> */}
                <i className="bi bi-arrow-right-circle-fill m-0"></i>
              </Link>:
              <Link to={`/`}>
              {/* <Link to={`https://3q1p4148-5173.inc1.devtunnels.ms`}> */}
                <i className="bi bi-arrow-right-circle-fill m-0"></i>
              </Link>
              }
            </div>
          </div>
        </div>
      </div>:
      <div> <p>loading</p></div>
      }
    </div>
  )
}

export default Viewstory