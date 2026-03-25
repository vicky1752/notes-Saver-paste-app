import React from 'react'
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Navbar from './components/Navbar';
import Home from './components/Home';
import Paste from './components/Paste';
import ViewPaste from './components/ViewPaste';



const router= createBrowserRouter(
  [
    {
      path:"/",
      element:
        <div>
          <Navbar/>
          <Home/>
        </div>
    },
    {
      path:"/pastes",
      element:
        <div>
          <Navbar/>
          <Paste/>
        </div>
    },
    {
      path:"/pastes/:id",
      element:
        <div>
          <Navbar/>
          <ViewPaste/>
        </div>
    },
  ]
);


const App = () => {
  return (
    <div>
      <h2 className='bg-amber-400 text-red-400 m-1.5 p-5 font-extrabold text-4xl  flex flex-col justify-center items-center '>Notes Saver Application "paste application"</h2>

      <RouterProvider router={router}/>
    </div>
  )
}

export default App
