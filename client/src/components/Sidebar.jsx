// import React, { useState } from 'react'
// import { assets } from '../assets/assets'
// import { useAppContext } from '../context/AppContext'
// import moment from 'moment'
// import toast from 'react-hot-toast'

// const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {

//   const { chats, setSelectedChat, theme, setTheme, user, navigate, createNewChat, axios, setChats, fetchUserChats,setToken, token} = useAppContext()
//   const [search, setSearch] = useState('')

//   const logout = () => {
//     localStorage.removeItem('token')
//     setToken(null)
//     toast.success('Logged out successfully')
//   }

//   const deleteChat = async (e, chatId) => {
//     try {
//       e.stopPropagation();
//       const confirm = window.confirm('Are you sure you want to delete this chat')
//       if (!confirm) return;

//       const { data } = await axios.post('/api/chat/delete', {chatId},{
//         headers: { Authorization: token} })
//       if (data.success) {
//         setChats(prev => prev.filter(chat=> chat._id !==chatId))
//         await fetchUserChats()
//         toast.success(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   return (
//     <div className={`flex flex-col h-screen overflow-y-auto min-w-72 p-5 dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30 border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-1 ${!isMenuOpen && 'max-md:-translate-x-full'}`}>
      
//       {/* logo */}
//       <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} alt="" className='w-full max-w-48' />

//       {/* new chat button */}
//       <button onClick={createNewChat} className='flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer'>
//         <span className='mr-2 text-xl'>+</span> New Chat
//       </button>

//       {/* search conversation */}
//       <div className='flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md'>
//         <img src={assets.search_icon} className='w-4 not-dark:invert' alt="" />
//         <input onChange={(e) => setSearch(e.target.value)} value={search} type="text"
//           placeholder='Search conversations' className='text-xs placeholder:text-gray-400 outline-none' />
//       </div>

//       {/* recent chats */}
//       {chats.length > 0 && <p className='mt-4 text-sm'>Recent Chats</p>}
//       <div className='flex-1 overflow-y-scroll mt-3 text-sm space-y-3'>
//         {
//           chats
//             .filter(chat =>
//               chat.messages[0] ? chat.messages[0]?.content.toLowerCase().includes(search.toLowerCase()) : chat.name.toLowerCase().includes(search.toLowerCase())
//             )
//             .map((chat, index) => (  // index define kiya
//               <div onClick={() => { navigate('/'); setSelectedChat(chat); setIsMenuOpen(false) }}
//                 key={chat.id || index} // fallback ke liye index use kiya
//                 className='p-2 px-4 dark:bg-[#57317C]/10 border border-gray-300 dark:border-[#80609F]/15 rounded-md cursor-pointer flex justify-between group'
//               >
//                 <div>
//                   <p className='truncate w-full'>
//                     {chat.messages.length > 0 ? chat.messages[0].content.slice(0, 32) : chat.name}
//                   </p>
//                   <p className='text-xs text-gray-500 dark:text-[#B1A6C0]'>
//                     {moment(chat.updatedAt).fromNow()}
//                   </p>
//                 </div>
//                 <img src={assets.bin_icon} className='hidden group-hover:block w-4 cursor-pointer not-dark:invert' alt="" 
//                   onClick={e=> toast.promise(deleteChat(e, chat._id), {loading:'deleting...'})}/>
//               </div>
//             ))
//         }
//       </div>

//       {/* community images */}
//       <div onClick={() => { navigate('/community'); setIsMenuOpen(false) }}
//         className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-105 transition-all'>
//         <img src={assets.gallery_icon} className='w-5 not-dark:invert' alt="" />
//         <div className='flex flex-col text-sm'>
//           <p>Community Images</p>
//         </div>
//       </div>

//       {/* credit purchases option */}
//       <div onClick={() => { navigate('/credits'); setIsMenuOpen(false) }}
//         className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'>
//         <img src={assets.diamond_icon} className='w-4.5 dark:invert' alt="" />
//         <div className='flex flex-col text-sm'>
//           <p>Credits: {user?.credits}</p>
//           <p className='text-xs text-gray-400'>Purchase credits to use quickgpt</p>
//         </div>
//       </div>

//       {/* dark mode toggle */}
//       <div className='flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md'>
//         <div className='flex items-center gap-2 text-sm'>
//           <img src={assets.theme_icon} className='w-4 not-dark:invert' alt="" />
//           <p>Dark Mode</p>
//         </div>
//         <label className='relative inline-flex cursor-pointer'>
//           <input onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
//             type="checkbox" className='sr-only peer' checked={theme === 'dark'} />
//           <div className='w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all'></div>
//           <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4'></span>
//         </label>
//       </div>

//       {/* user account */}
//       <div className='flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer group'>
//         <img src={assets.user_icon} className='w-7 rounded-full' alt="" />
//         <p className='flex-1 text-sm dark:text-primary truncate'>{user ? user.name : 'Login your account'}</p>
//         {user && <img onClick={logout} src={assets.logout_icon} className='h-5 cursor-pointer hidden not-dark:invert group-hover:block' />}
//       </div>

//       <img onClick={() => setIsMenuOpen(false)} src={assets.close_icon} className='absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert' alt="" />

//     </div>
//   )
// }

// export default Sidebar


import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import moment from 'moment'
import toast from 'react-hot-toast'

const confirmToast = (message) =>
  new Promise((resolve) => {
    toast.custom((t) => (
      <div
        className={`bg-white dark:bg-[#1B1224] border border-gray-200 dark:border-white/10 shadow-xl rounded-lg p-4 flex flex-col gap-3 w-72 ${
          t.visible ? 'animate-[fadeSlideUp_0.2s_ease-out]' : 'opacity-0'
        }`}
      >
        <p className="text-sm text-gray-700 dark:text-[#B1A6C0]">{message}</p>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => { toast.dismiss(t.id); resolve(false); }}
            className="text-xs px-3 py-1.5 rounded-md border border-gray-300 dark:border-white/15 text-gray-600 dark:text-[#B1A6C0] hover:bg-gray-100 dark:hover:bg-white/5 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => { toast.dismiss(t.id); resolve(true); }}
            className="text-xs px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    ), { duration: Infinity });
  });

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {

  const {
    chats,
    selectedChat,
    setSelectedChat,
    theme,
    setTheme,
    user,
    navigate,
    createNewChat,
    axios,
    setChats,
    fetchUsersChats,   // ✅ yaha sahi naam (pehle fetchUserChats tha)
    setToken,
    token
  } = useAppContext()

  const [search, setSearch] = useState('')

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    toast.success('Logged out successfully')
  }

  const requestDeleteChat = async (e, chatId) => {
    e.stopPropagation();
    const confirmed = await confirmToast('Are you sure you want to delete this chat?')
    if (!confirmed) return;
    await toast.promise(deleteChat(chatId), { loading: 'deleting...' })
  }

  const deleteChat = async (chatId) => {
    try {
      const { data } = await axios.post(
        '/api/chat/delete',
        { chatId },
        {
          headers: { Authorization: `Bearer ${token}` }  // ✅ main fix
        }
      )

      if (data.success) {
        // local state se hatao
        setChats(prev => prev.filter(chat => chat._id !== chatId))
        // server se fresh fetch
        await fetchUsersChats()
        toast.success(data.message || 'Chat deleted')
      } else {
        toast.error(data.message || 'Failed to delete chat')
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className={`flex flex-col h-screen overflow-y-auto min-w-72 p-5 dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30 border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-1 ${!isMenuOpen && 'max-md:-translate-x-full'}`}>

      {/* logo */}
      <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} alt="" className='w-full max-w-48' />

      {/* new chat button */}
      <button onClick={createNewChat} className='flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md cursor-pointer'>
        <span className='mr-2 text-xl'>+</span> New Chat
      </button>

      {/* search conversation */}
      <div className='flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md'>
        <img src={assets.search_icon} className='w-4 not-dark:invert' alt="" />
        <input
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          type="text"
          placeholder='Search conversations'
          className='text-xs placeholder:text-gray-400 outline-none'
        />
      </div>

      {/* recent chats */}
      {chats.length > 0 && <p className='mt-4 text-sm'>Recent Chats</p>}
      <div className='flex-1 overflow-y-scroll mt-3 text-sm space-y-3'>
        {chats
          .filter(chat =>
            chat.messages[0]
              ? chat.messages[0]?.content.toLowerCase().includes(search.toLowerCase())
              : chat.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((chat, index) => {
            const isActive = selectedChat?._id === chat._id;
            return (
              <div
                onClick={() => { navigate('/'); setSelectedChat(chat); setIsMenuOpen(false) }}
                key={chat._id || index}   // ✅ _id use kiya
                className={`p-2 px-4 border rounded-md cursor-pointer flex justify-between group transition-colors ${
                  isActive
                    ? 'bg-purple-100 dark:bg-[#57317C]/50 border-purple-400 dark:border-[#A456F7]/70 ring-1 ring-purple-300 dark:ring-[#A456F7]/40'
                    : 'dark:bg-[#57317C]/10 border-gray-300 dark:border-[#80609F]/15 hover:bg-gray-50 dark:hover:bg-[#57317C]/20'
                }`}
              >
                <div>
                  <p className={`truncate w-full ${isActive ? 'text-purple-700 dark:text-white font-medium' : ''}`}>
                    {chat.messages.length > 0 ? chat.messages[0].content.slice(0, 32) : chat.name}
                  </p>
                  <p className='text-xs text-gray-500 dark:text-[#B1A6C0]'>
                    {moment(chat.updatedAt).fromNow()}
                  </p>
                </div>
                <img
                  src={assets.bin_icon}
                  className='hidden group-hover:block w-4 cursor-pointer not-dark:invert'
                  alt=""
                  onClick={e => requestDeleteChat(e, chat._id)}
                />
              </div>
            );
          })}
      </div>

      {/* community images */}
      <div
        onClick={() => { navigate('/community'); setIsMenuOpen(false) }}
        className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-105 transition-all'
      >
        <img src={assets.gallery_icon} className='w-5 not-dark:invert' alt="" />
        <div className='flex flex-col text-sm'>
          <p>Community Images</p>
        </div>
      </div>

      {/* credit purchases option */}
      <div
        onClick={() => { navigate('/credits'); setIsMenuOpen(false) }}
        className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'
      >
        <img src={assets.diamond_icon} className='w-4.5 dark:invert' alt="" />
        <div className='flex flex-col text-sm'>
          <p>Credits: {user?.credits}</p>
          <p className='text-xs text-gray-400'>Purchase credits to use quickgpt</p>
        </div>
      </div>

      {/* dark mode toggle */}
      <div className='flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md'>
        <div className='flex items-center gap-2 text-sm'>
          <img src={assets.theme_icon} className='w-4 not-dark:invert' alt="" />
          <p>Dark Mode</p>
        </div>
        <label className='relative inline-flex cursor-pointer'>
          <input
            onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            type="checkbox"
            className='sr-only peer'
            checked={theme === 'dark'}
          />
          <div className='w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all'></div>
          <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4'></span>
        </label>
      </div>

      {/* user account */}
      <div className='flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer group'>
        <img src={assets.user_icon} className='w-7 rounded-full' alt="" />
        <p className='flex-1 text-sm dark:text-primary truncate'>
          {user ? user.name : 'Login your account'}
        </p>
        {user && (
          <img
            onClick={logout}
            src={assets.logout_icon}
            className='h-5 cursor-pointer hidden not-dark:invert group-hover:block'
            alt=""
          />
        )}
      </div>

      <img
        onClick={() => setIsMenuOpen(false)}
        src={assets.close_icon}
        className='absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert'
        alt=""
      />
    </div>
  )
}

export default Sidebar
