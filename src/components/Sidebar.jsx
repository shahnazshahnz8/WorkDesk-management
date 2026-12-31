import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import {
  FaRegCircleCheck,
  FaTableCellsLarge,
  FaRegFolderOpen,
  FaUserGroup,
  FaUserPlus,
  FaRegCircleUser,
  FaArrowRightFromBracket,
} from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { activeuser } from "../slices/ControlRouteSlice";
import AvatarImage from '../assets/avatar.jpg'

const Sidebar = () => {
   let user = useSelector(state=>state.controleRoute.value)

  const auth = getAuth();
  const dispatch = useDispatch()
  const navigate = useNavigate();

 

  const handleLogout = () => {
    signOut(auth).then(() => {
      dispatch(activeuser(null))
      localStorage.removeItem("userinfo")
      toast.success("Logout Successful");
      navigate("/login");
    

    });
  };
console.log(user)
  const activeClass =
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] bg-indigo-50 text-indigo-700 font-semibold";
  const normalClass =
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-slate-600 hover:bg-slate-50";

  return (
    <div className="flex h-screen  flex-col border-r border-slate-100 bg-white px-3 py-4">
      <div className="flex items-center gap-2.5 px-2 pb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
          <FaRegCircleCheck className="text-white" />
        </div>
        <p className="text-[15px] font-bold text-slate-900">PulseTask</p>
      </div>

      <div className="flex flex-col gap-1">
        <NavLink
          to="/home/dashboard"
         end
          className={({isActive})=>
            
            isActive ? activeClass:normalClass
           
          }
        >
          <FaTableCellsLarge />
          <p className="flex-1">Dashboard</p>
        </NavLink>

        <NavLink
          to="/home/myproject"
          end
          className={({isActive})=>
            
            isActive ? activeClass:normalClass
           
          }
         
        >
          <FaRegFolderOpen />
          <p className="flex-1">My Projects</p>
        </NavLink>

        <NavLink
          to="/home/teammember"
          end
          className={({isActive})=>
            
            isActive ? activeClass:normalClass
           
          }
          
        >
          <FaUserGroup />
          <p className="flex-1">Team Members</p>
        </NavLink>

        <NavLink
          to="/home/teamrequest"
          end
          className={({isActive})=>
            
            isActive ? activeClass:normalClass
           
          }
          
        >
          <FaUserPlus />
          <p className="flex-1">Team Requests</p>
          
          <span className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600">
            2
          </span>
        </NavLink>

        <NavLink
          to="/home/profile"
          end
          className={({isActive})=>
            
            isActive ? activeClass:normalClass
           
          }
         
        >
          <FaRegCircleUser />
          <p className="flex-1">Profile</p>
        </NavLink>
      </div>

      <div className="mt-auto border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2.5 px-2">
          <img
            className="h-8 w-8 rounded-full object-cover"
            src={user?.photoURL || AvatarImage}
            alt=""
          />
          <div>
            <p className="text-xs font-semibold text-slate-900">
              {user?.displayName}
            </p>
            <p className="text-[10px] text-slate-500">
             {user?.email}
            </p>
          </div>
        </div>

        <p
          onClick={handleLogout}
          className="mt-3 flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-semibold text-red-600 hover:bg-red-50"
        >
          <FaArrowRightFromBracket />
          Logout
        </p>
      </div>
    </div>
  );
};

export default Sidebar;