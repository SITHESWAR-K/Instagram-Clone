import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Viewstory from './Viewstory'
import Profile from './Profile'
import Zoho from './Zoho'
import Firebase from './Firebase'
const router = createBrowserRouter([
  {
    path:'/',
    element:<App/>
  },
  {
    path:'/storys/:id',
    element:<Viewstory/>
  },
  {
    path:'/profile',
    element:<Profile/>
  },{
    path:'/zoho',
    element:<Zoho/>
  },{
    path:'/fire',
    element:<Firebase/>
  }
])
createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}/>
)
