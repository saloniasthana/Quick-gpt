import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import { useAppContext } from "../context/AppContext";


const Community = () => {

  const[images, setImages]= useState([])
  const[loading,setLoading]=useState(true)
  const[selectedImage, setSelectedImage]=useState(null)
  const {axios}= useAppContext();

  const fetchImages=async()=>{
    try {
      const {data} = await axios.get('/api/user/published-images')
      if(data.success){
        setImages(data.images)
      } else{
        toast.error(data.message )
      }
    } catch (error) {
      toast.error(error.message )

    }
    setLoading(false)
  }

  useEffect(()=> {
    fetchImages()
  },[])


  return (
    <div className='p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full
    overflow-y-scroll'>
    <h2 className='text-xl font-semibold mb-6 text-gray-800
    dark:text-purple-100'>Community Images</h2>

    {loading ? (
      <div className='flex flex-wrap max-sm:justify-center gap-5'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className='w-40 h-40 sm:w-52 sm:h-50 2xl:h-62 rounded-lg bg-gray-200 dark:bg-[#57317C]/20 animate-pulse' />
        ))}
      </div>
    ) : images.length > 0 ? (
      <div className='flex flex-wrap max-sm:justify-center gap-5 '>
        {images.map((item,index)=> (
          <button key={index} type="button" onClick={() => setSelectedImage(item)} className='relative
          group block rounded-lg overflow-hidden border border-gray-200
          dark:border-purple-700 shadow-sm hover:shadow-md transition-shadow
          duration-300 text-left cursor-pointer'>
            <img src={item.imageUrl} alt="" className='w-full h-40 md:h-50
            2xl:h-62 object-cover group-hover:scale-105 transition-transform
            duration-300 ease-in-out'/>
            <p className='absolute bottom-0 right-0 text-xs bg-black/50
            backdrop-blur text-white px-4 py-1 rounded-t1-xl opacity-0
            group-hover:opacity-100 transition duration-300'>Created by {item.userName}</p>
          </button>
        ))}
      </div>
    ):(
      <p className='text-center text-gray-600 dark:text-purple-200'>No images Available</p>
    )
    }

    {selectedImage && (
      <div
        onClick={() => setSelectedImage(null)}
        className='fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-[fadeSlideUp_0.2s_ease-out]'
      >
        <button
          type="button"
          onClick={() => setSelectedImage(null)}
          className='absolute top-5 right-5 text-white/80 hover:text-white text-3xl leading-none cursor-pointer'
          aria-label="Close"
        >
          &times;
        </button>
        <img
          src={selectedImage.imageUrl}
          alt=""
          onClick={(e) => e.stopPropagation()}
          className='max-w-full max-h-[85vh] rounded-lg shadow-2xl'
        />
        <p className='absolute bottom-6 text-sm text-white/80'>Created by {selectedImage.userName}</p>
      </div>
    )}
    </div>
  )
}

export default Community


// import React, { useEffect, useState } from 'react'
// import { dummyPublishedImages } from '../assets/assets'
// import Loading from './Loading'
// import toast from 'react-hot-toast'
// import { set } from 'react-hook-form'

// const Community = () => {

//   const[images, setImages]= useState([])
//   const[loading,setLoading]=useState(true)
//   const {axios}= useAppContext();

//   const fetchImages=async()=>{
//     try {
//       const {data} = await axios.get('/api/user/published-images')
//       if(data.success){
//         setImages(data.images)
//       } else{
//         toast.error(data.message )
//       }
//     } catch (error) {
//       toast.error(error.message )

//     }
//     setLoading(false)
//   }

//   useEffect(()=> {
//     fetchImages()
//   },[])

//   if(loading) return <Loading/>


//   return (
//     <div className='p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full 
//     overflow-y-scroll'>
//     <h2 className='text-xl font-semibold mb-6 text-gray-800 
//     dark:text-purple-100'>Community Images</h2>
    
//     {images.length > 0 ? (
//       <div className='flex flex-wrap max-sm:justify-center gap-5 '>
//         {images.map((item,index)=> (
//           <a key={index} href={item.imageurl} target='_blank' className='relative 
//           group block rounded-lg overflow-hidden border border-gray-200 
//           dark:border-purple-700 shadow-sm hover:shadow-md transition-shadow 
//           duration-300'>
//             <img src={item.imageUrl} alt="" className='w-full h-40 md:h-50 
//             2xl:h-62 object-cover group-hover:scale-105 transition-transform
//             duration-300 ease-in-out'/>
//             <p className='absolute bottom-0 right-0 text-xs bg-black/50 
//             backdrop-blur text-white px-4 py-1 rounded-t1-xl opacity-0
//             group-hover:opacity-100 transition duration-300'>Created by {item.userName}</p>
//           </a>
//         ))}
//       </div>
//     ):(
//       <p className='text-center text-gray-600 dark:text-purple-200'>No images Available</p>
//     )
//     }
//     </div>
//   )
// }

// export default Community ;