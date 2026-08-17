// import React, { useEffect, useState } from 'react'
// import { dummyPlans } from '../assets/assets'
// import Loading from './Loading'
// import { useAppContext } from '../context/AppContext';
// import toast from 'react-hot-toast';


// const Credits = () => {

//   const[plans, setPlans]=useState([])
//   const[loading,setLoading]=useState(true)
//   const {token, axios}= useAppContext();

//   const fetchPlans=async()=>{
//    try {
//     const {data}= await axios.get('/api/credits/plan',{
//       headers:{
//         Authorization:token}
      
//     })
//     if(data.success){
//       setPlans(data.plans)
//     } else{
//       toast.error(data.message || "Failed to fetch plans")
//     }
//    } catch (error) {
//     toast.error(error.message)
//    }
//    setLoading(false)
//   }

//    const purchasePlan= async(planId)=>{
//     try {
//       const {data}= await axios.post('/api/credits/purchase',{planId},{
//         headers:{
//           Authorization:token}}
//       )
//       if(data.success){
//         window.location.href=data.url}
//         else{
//           toast.error(data.message )
//         }
//       } catch (error) {
//         toast.error(error.message )
//       }
//     }




//   useEffect(()  => {
//     fetchPlans()
//   },[])

//   if(loading) return <Loading/>


//   return (
//     <div className='max-w-7xl h-screen overflow-y-scroll mx-auto px-4 sm:px:6 
//     lg:px-8 py-12'>
//     <h2 className='text-3xl font-semibold text-center mb-10 xl:mt-30 
//     text-gray-800 dark:text-white'>Credits Plans</h2>

//   <div className='flex flex-wrap justify-center gap-8'>
//     {plans.map((plan)=>(
//       <div key={plan._id} className={`border border-gray-200
//       dark:border-purple-700 rounded-lg shadow hover:shadow-lg
//       transition-shadow p-6 min-w-[300px] flex flex-col ${plan._id === "pro" ? 
//       "bg-purple-50 dark:bg-purple-900" : "bg-white dark:bg-transparent"}`}>
//         <div className='flex-1'>
//         <h3 className='text-xl font-semibold text-gray-900 dark:text-white 
//         mb-2'>{plan.name}</h3>
//         <p className='text-2xl font-bold text-purple-600 dark:text-purple-300 mb-4'>${plan.price}
//         <span className='text-base font-normal text-gray-600 
//         dark:text-purple-200'>{' '}/ {plan.credits} credits </span>
//         </p>
//         <ul className='list-disc list-inside text-sm text-gray-700 dark:text-purple-200 space-y-1'>
//         {plan.features.map((feature, index) => (
//           <li key={index}>{feature}</li>
//         ))}
//         </ul>
//       </div>
//       <button onClick={()=> toast.promise(purchasePlan(plan._id), {loading:'Processing....'})} className='mt-6 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-medium py-2 rounded transition-colors cursor-pointer'>Buy Now</button>
//       </div>
//     ))}
//   </div>
//     </div>
//   )
// }

// export default Credits

import React, { useEffect, useState } from 'react';
import Loading from './Loading';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Credits = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token, axios } = useAppContext();

  const fetchPlans = async () => {
    try {
      const { data } = await axios.get('/api/credit/plans');  // ✅ correct route

      if (data.success) {
        setPlans(data.plans);
      } else {
        toast.error(data.message || 'Failed to fetch plans');
      }
    } catch (error) {
      toast.error(error.message || 'Failed to fetch plans');
    }
    setLoading(false);
  };

  const purchasePlan = async (planId) => {
    try {
      const { data } = await axios.post(
        '/api/credit/purchase',             // ✅ correct route
        { planId },
        {
          headers: {
            Authorization: `Bearer ${token}`,  // ✅ correct header
          },
        }
      );

      if (data.success) {
        // Stripe checkout URL / session URL
        window.location.href = data.url;
      } else {
        toast.error(data.message || 'Failed to create checkout session');
      }
    } catch (error) {
      toast.error(error.message || 'Payment failed');
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl h-screen overflow-y-scroll mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-semibold text-center mb-10 text-gray-800 dark:text-white">
        Credits Plans
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className={`relative border rounded-lg shadow hover:shadow-lg transition-shadow p-6 min-w-[300px] flex flex-col ${
              plan._id === 'pro'
                ? 'border-purple-400 dark:border-purple-500 bg-purple-50 dark:bg-purple-900'
                : 'border-gray-200 dark:border-purple-700 bg-white dark:bg-transparent'
            }`}
          >
            {plan._id === 'pro' && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-white text-xs font-medium px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                Most Popular
              </span>
            )}
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-300 mb-4">
                ${plan.price}
                <span className="text-base font-normal text-gray-600 dark:text-purple-200">
                  {' '}
                  / {plan.credits} credits
                </span>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 dark:text-purple-200 space-y-1">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <button
              onClick={() =>
                toast.promise(purchasePlan(plan._id), {
                  loading: 'Processing...',
                })
              }
              className="mt-6 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-medium py-2 rounded transition-colors cursor-pointer"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Credits;
