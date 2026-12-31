import React from 'react'
import { useSelector } from 'react-redux';
import AvatarImage from '../assets/avatar.jpg'
const API_KEY = import.meta.env.VITE_IMGBB_API_KEY;


const Profile = () => {
 const user = useSelector(state => state.controleRoute.value)
 console.log(user.photoURL)
  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold">
        My Profile
      </h1>
      
      <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
        <div className="flex items-center gap-4">

          <img
            src={user?.photoURL || AvatarImage}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />

          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              {user?.displayName || "User"}
            </h2>

            <p className="text-sm text-slate-500">
              {user?.email}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Profile