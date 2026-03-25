import React, { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {removeFromPaste} from '../redux/pasteSlice'
import toast from 'react-hot-toast';
import {NavLink} from 'react-router-dom'
import ViewPaste from './ViewPaste';
import ShareButton from './ShareButton';
// import toast from 'react-hot-toast';

const Paste = () => {
  const paste= useSelector((state)=>state.paste.pastes);
  const [searchTerms , setSearchTerms]=useState('');
  const dispatch = useDispatch();

  const filteredData= paste.filter((paste)=>paste.title.toLowerCase().includes(searchTerms.toLowerCase()));

  // for standard date and time 
  const formattedDate = new Date(paste.createdAt).toLocaleString("en-IN");

  //  delete function
  function handleDelete(pasteId){
    dispatch(removeFromPaste(pasteId));
    
  }

  return (
    <div>
      {/* list of pastes */}
      {/* search bar */}
      <input 
      className='bg-gray-200 p-2 mt-6 min-w-[600px] border rounded-2xl mx-6'
      type="search" 
      placeholder='search here'
      onChange={(e)=>setSearchTerms(e.target.value)}/>

      <p className='gap-5 m-6 text-3xl p-3'>LIST OF PASTES</p>
      <div className='flex flex-col gap-5 m-6 bg-amber-100 p-3 pl-7 ' >
        {
          filteredData.length>0 && filteredData.map(
            (paste)=>{
               return(
               <div className='border p-2 flex flex-col gap-4' key={paste?._id}>
                 <div className='font-bold'>
                  {paste.title}
                 </div>
                 <div className='break-all  whitespace-pre-wrap max-h-20 overflow-hidden'>
                  {paste.content}
                 </div>

                 <div className='flex flex-row place-content-evenly bg-amber-400 '>
                      <button className='hover:text-red-600'>
                        <NavLink to={`/?pasteId=${paste._id}`}>
                           Edit
                        </NavLink>
                      </button >
                        
                      <button
                      className='hover:text-red-600'>
                         <NavLink to={`/pastes/${paste?._id}`}>
                           View
                         </NavLink>
                      </button>

                      <button onClick={()=> handleDelete(paste?._id)}
                      className='hover:text-red-600'>
                        Delete
                      </button>

                      <button onClick={() => {navigator.clipboard.writeText(paste?.content)
                        toast.success("Copied To Clipboard")
                      }}                       
                      className='hover:text-red-600'>
                        Copy
                      </button>




                       
                          
                        
                      <button className='hover:text-red-600'>
                         {/* share button */}
                         <ShareButton/>
                      </button>





                 </div>

                 {/* date */}
                 {/* <div className='flex place-content-center'>{paste.createdAt}</div> */}
                 <div className='flex place-content-center'>
                  {
                    paste.createdAt
                      ? new Date(paste.createdAt).toLocaleString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "No date"
                  }
                 
                 </div>
                  
               </div>
            )
          })
        }

      </div>
    </div>
  )
}

export default Paste
