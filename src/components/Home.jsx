import React, { useEffect, useState} from 'react'
import { useSearchParams } from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import { addToPaste, updateToPastes } from '../redux/pasteSlice';


const Home = () => {

    const [title, setTitle] = useState("");
    const [value, setValue]=useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId=searchParams.get("pasteId")
    const dispatch = useDispatch();

    const allPastes =useSelector((state) => state.paste.pastes);

    useEffect(()=> {
            if (pasteId) {
                const paste=allPastes.find((p) => p._id===pasteId );
                if (paste) {                    // ✅ only run if paste exists
                setTitle(paste.title);
                setValue(paste.content);
            }
            }
            
        },[pasteId, allPastes]);




    function createPaste(){
        const paste={
            title: title,
            content: value,
            _id:pasteId || Date.now().toString(36),
            createdAt:new Date().toISOString(),

        }

        



        if(pasteId){
            // update
            dispatch(updateToPastes(paste));
        }
        else{
            // create
            dispatch(addToPaste(paste));
        }

        // after creation or updation clean everything
        setTitle('');
        setValue("");
        setSearchParams({});
    }

  return (
    <div>
        <div>
        <input className='bg-amber-100 ml-10 p-2 text-2xl border-2 rounded-2xl'
        type="text" placeholder='enter title here' value={title} onChange={(e)=> setTitle(e.target.value)} />

        <button
          onClick={createPaste} 
         className='bg-gray-300 p-3 mx-7 rounded-2xl border-2 hover:bg-gray-400'>
                {
                    pasteId ? "update pste" : "create my paste"
                }
        </button>
        </div>

        <div>
            <textarea 
            
            className='bg-gray-200 m-10 p-4 border-2 min-w-[500px]'
            value={value}
            placeholder='enter content here'
            onChange={(e)=>setValue(e.target.value)}
             rows="20"
             />
        </div>
    </div>
  )
}

export default Home
