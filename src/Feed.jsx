import React from 'react'
import Posts from './posts'
import Stories from './stories'

function Feed() {
  return (
    <div className='d-flex flex-column justify-content-center my-lg-4 py-2 gap-3 '>
      <Stories/>
      <Posts/>
    </div>
  )
}

export default Feed