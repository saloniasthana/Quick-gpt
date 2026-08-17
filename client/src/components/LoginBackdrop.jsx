import React from 'react'
import { assets } from '../assets/assets'

// Purely decorative preview of the chat UI, shown blurred behind the login card
const LoginBackdrop = () => {
  const previewChats = ['Trip planning ideas', 'Realistic mountain art', 'Resume bullet points']

  return (
    <div className="flex h-full w-full text-white">
      <div className="hidden md:flex flex-col h-full w-72 p-5 border-r border-[#80609F]/20">
        <img src={assets.logo_full} alt="" className="w-40" />

        <div className="flex justify-center items-center w-full py-2 mt-8 bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-sm rounded-md">
          <span className="mr-2 text-lg">+</span> New Chat
        </div>

        <p className="mt-8 text-xs text-[#B1A6C0]">Recent Chats</p>
        <div className="mt-3 space-y-2">
          {previewChats.map((t) => (
            <div
              key={t}
              className="p-2 px-3 bg-[#57317C]/10 border border-[#80609F]/15 rounded-md text-xs text-[#B1A6C0] truncate"
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-2">
        <img src={assets.logo_full} alt="" className="w-48 sm:w-56" />
        <p className="mt-3 text-3xl sm:text-5xl text-center text-white/60">Ask me anything.</p>
      </div>
    </div>
  )
}

export default LoginBackdrop
