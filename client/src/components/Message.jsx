import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import moment from 'moment';
import Markdown from 'react-markdown';
import Prism from 'prismjs';
import toast from 'react-hot-toast';

const CopyIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
  </svg>
);

const Message = ({message}) => {

useEffect(() => {
  Prism.highlightAll();
}, [message.content]);

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      toast.error('Could not copy');
    }
  };

  if (!message || !message.role) return null;

  return (
    <div className='animate-[fadeSlideUp_0.35s_ease-out]'>

      {message.role === "user" ? (

        <div className='flex items-start justify-end my-4 gap-2'>
          <div className='flex flex-col gap-2 p-2 px-4 bg-slate-50 dark:bg-[#57317C]/30 border border-[#80609F]/30 rounded-md max-w-2xl'>
            <p className='text-sm dark:text-primary'>{message.content}</p>
            <span className='text-xs text-gray-400 dark:text-[#B1A6C0]'>
            {moment(message.timestamp).fromNow()}</span>
          </div>
          <img src={assets.user_icon} alt="User Avatar" className='w-8 rounded-full'/>
        </div>
      )
      :
      (
        // Assistant Message (Left Alignment)
        <div className='flex items-start justify-start my-4 gap-2 group'>

          {/* Assistant Avatar (Logo ya default icon) */}
          <img
            src={assets.logo} // Yahan ek appropriate logo/icon use kiya hai
            alt="AI Avatar"
            className='w-8 rounded-full'
          />

          {/* Fix 2: 'inline-flex' hata kar proper div structure diya */}
          <div className='flex flex-col gap-2 p-2 px-4 max-w-2xl bg-primary/20
          dark:bg-[#57317C]/30 border border-[#80609F]/30 rounded-md'>

            {message.isImage ? (
              <img src={message.content} alt="Generated Image" className='w-full max-w-md mt-2 rounded-md'/>
            ) : (
              <div className='text-sm dark:text-primary reset-tw'>
              <Markdown>{message.content}</Markdown></div>
            )}

            <div className='flex items-center justify-between gap-2'>
              <span className='text-xs text-gray-400 dark:text-[#B1A6C0]'>
              {moment(message.timestamp).fromNow()}</span>

              {!message.isImage && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className='opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 dark:text-[#B1A6C0] hover:text-purple-600 dark:hover:text-purple-300 cursor-pointer'
                  aria-label="Copy response"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Message
