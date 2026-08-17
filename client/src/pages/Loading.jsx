import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const Loading = () => {
  const navigate=useNavigate()
  const {fetchUser}=useAppContext();
  const [message, setMessage] = useState('Confirming your payment...')


  useEffect(()=> {
    const messageTimer = setTimeout(()=> setMessage('Almost there...'), 4000)
    const timeout = setTimeout(()=> {
      fetchUser()
      navigate('/')
    },8000)
    return ()=> { clearTimeout(timeout); clearTimeout(messageTimer) }
  },[])


  return (
    <div className='bg-gradient-to-b from-[#531B81] to-[#29184B]
    backdrop-opacity-60 flex flex-col items-center justify-center gap-4 h-screen w-screen
    text-white text-2xl'>
    <div className='w-12 h-12 rounded-full border-4 border-white/30 border-t-white animate-spin'></div>
    <p className='text-base text-white/80'>{message}</p>
    </div>
  )
}

export default Loading
