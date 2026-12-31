import React from 'react'
import { useSelector } from 'react-redux'
import AvatarImage from '../assets/Avatar.jpg'



const Dashboard = () => {
  let user = useSelector(state => state.controleRoute.value)





  return (
    <section className='w-full '>
      <div className=''>
        <div className='py-4 bg-[#fff] shadow-2xl w-full border-b border-slate-100 flex'>
          <h1 className='text-lg font-semibold pl-3 w-[80%]'>Dashboard</h1>


          <div className='flex items-center gap-3 w-[20%]'>
            <img
              src={AvatarImage}
              alt='Profile'
              className='w-10 h-10 rounded-full object-cover'
            />

            <h2 className='text-sm font-semibold text-gray-700'>
              {user?.displayName || 'User'}
            </h2>

          </div>
        </div>
        <div className='flex mt-3'>
          <div className='w-[80%] pl-3'>
            <h1 className='text-2xl font-bold text-gray-800'>Welcome to WorkDesk</h1>
            <p className='pt-2 text-sm text-gray-500'>Here's a quick overview of your projects and team tasks for today.</p>
          </div>
          <div className='w-[20%]'>
            <button className='bg-indigo-600 text-white px-5 py-3 rounded-lg text-sm font-medium'> View all projects</button>


          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard