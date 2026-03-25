import React, { useEffect, useState} from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import { addToPaste, updateToPastes } from '../redux/pasteSlice';


const ViewPaste = () => {
  const {id} = useParams();
  const allPastes= useSelector((state) => state.paste.pastes);
  const paste=allPastes.filter((p)=> p._id === id)[0];
  return (
    <div>
        <div>
        <input className='bg-amber-100 ml-10 p-2 text-2xl border-2 rounded-2xl'
        type="text" placeholder='enter title here'
        value={paste.title} 
        disabled
        onChange={(e)=> setTitle(e.target.value)} />

        {/* <button
          onClick={createPaste} 
         className='bg-gray-300 p-3 mx-7 rounded-2xl border-2 hover:bg-gray-400'>
                {
                    pasteId ? "update pste" : "create my paste"
                }
        </button> */}
        </div>

        <div>
            <textarea 
            
            className='bg-gray-200 m-10 p-4 border-2 min-w-[500px]'
            value={paste.content}
            placeholder='enter content here'
            onChange={(e)=>setValue(e.target.value)}
             rows="20"
             disabled
             />
        </div>
    </div>
  )
}

export default ViewPaste
