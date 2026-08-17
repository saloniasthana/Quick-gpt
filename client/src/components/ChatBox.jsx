

import React, { useEffect, useState, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import Message from './Message';
import toast from 'react-hot-toast';

const suggestedPrompts = [
  { label: '💡 Explain a concept', prompt: 'Explain quantum computing in simple terms', mode: 'text' },
  { label: '✍️ Write something', prompt: 'Write a short poem about the ocean', mode: 'text' },
  { label: '🎨 Generate an image', prompt: 'A futuristic city skyline at sunset, digital art', mode: 'image' },
  { label: '🚀 Get productive', prompt: 'Give me 5 tips to stay productive while working from home', mode: 'text' },
];

const ChatBox = () => {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const textareaRef = useRef(null);

  const { selectedChat, theme, user, axios, token, setUser } = useAppContext();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('text'); // 'text' or 'image'
  const [pendingMode, setPendingMode] = useState('text'); // mode of the in-flight request
  const [isPublished, setIsPublished] = useState(false);

  const resetTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const autoResizeTextarea = (el) => {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  const handleChipClick = (chip) => {
    setMode(chip.mode);
    setPrompt(chip.prompt);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
      if (textareaRef.current) autoResizeTextarea(textareaRef.current);
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!user) return toast('Login to send a message');
      if (!selectedChat) return toast.error('No chat selected');

      setLoading(true);
      setPendingMode(mode);

      const promptCopy = prompt;
      setPrompt('');
      resetTextareaHeight();

      // show user message immediately in UI
      setMessages((prev) => [
        ...prev,
        {
          role: 'user',
          content: promptCopy,
          timestamp: Date.now(),
          isImage: false,
        },
      ]);

      const { data } = await axios.post(
        `/api/message/${mode}`,
        {
          chatId: selectedChat._id,
          prompt: promptCopy,
          isPublished,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ IMPORTANT
          },
        }
      );

      if (data.success) {
        setMessages((prev) => [...prev, data.reply]);

        // decrease credits in UI
        if (mode === 'image') {
          setUser((prev) => ({ ...prev, credits: prev.credits - 2 }));
        } else {
          setUser((prev) => ({ ...prev, credits: prev.credits - 1 }));
        }
      } else {
        toast.error(data.message || 'Something went wrong');
        setPrompt(promptCopy); // revert prompt if failed
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages || []);
    }
  }, [selectedChat]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  return (
    <div className="flex-1 flex flex-col justify-between m-5 md:m-10 max-md:mt-14 2xl:pr-40 h-full">
      {/* chat messages */}
      <div ref={containerRef} className="flex-1 mb-1.5 overflow-y-scroll">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-primary">
            <img
              src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}
              alt=""
              className="w-full max-w-56 sm:max-w-68"
            />
            <p className="mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white">
              Ask me anything.
            </p>

            <div className="flex flex-wrap justify-center gap-2 mt-6 max-w-lg">
              {suggestedPrompts.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className="text-xs sm:text-sm px-4 py-2 rounded-full border border-primary/60 dark:border-[#80609F]/40 text-gray-600 dark:text-[#B1A6C0] hover:bg-primary/10 dark:hover:bg-[#57317C]/20 transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}

        {/* Loading state */}
        {loading && (
          pendingMode === 'image' ? (
            <div className="flex items-start gap-2 mt-2">
              <img src={assets.logo} alt="" className="w-8 rounded-full" />
              <div className="w-56 h-40 sm:w-72 sm:h-48 rounded-md bg-primary/20 dark:bg-[#57317C]/30 border border-[#80609F]/30 animate-pulse flex items-center justify-center text-xs text-gray-500 dark:text-[#B1A6C0]">
                Generating image...
              </div>
            </div>
          ) : (
            <div className="loader flex items-center gap-1.5 mt-2">
              <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce" />
            </div>
          )
        )}
      </div>

      {mode === 'image' && (
        <label className="inline-flex items-center gap-2 mb-2 text-sm mx-auto">
          <p className="text-xs">Publish Generated Image to Community</p>
          <input
            type="checkbox"
            className="cursor-pointer"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </label>
      )}

      {/* prompt input box */}
      <form
        ref={formRef}
        onSubmit={onSubmit}
        className="bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-3xl w-full max-w-2xl p-3 pl-4 mx-auto flex gap-3 items-end"
      >
        <select
          onChange={(e) => setMode(e.target.value)}
          value={mode}
          className="text-sm pl-3 pr-2 py-2 outline-none"
        >
          <option className="dark:bg-purple-900" value="text">
            Text
          </option>
          <option className="dark:bg-purple-900" value="image">
            Image
          </option>
        </select>
        <textarea
          ref={textareaRef}
          rows={1}
          onChange={(e) => setPrompt(e.target.value)}
          onInput={(e) => autoResizeTextarea(e.target)}
          onKeyDown={handleKeyDown}
          value={prompt}
          placeholder="Type your prompt here... (Shift+Enter for new line)"
          className="flex-1 w-full text-sm outline-none resize-none py-2 max-h-40 overflow-y-auto bg-transparent"
          required
        />
        <button disabled={loading} className="pb-1">
          <img
            src={loading ? assets.stop_icon : assets.send_icon}
            className="w-8 cursor-pointer"
            alt=""
          />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
