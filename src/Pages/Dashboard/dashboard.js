import React,{useState,useEffect,useRef} from "react";
import MenuIcon from "@mui/icons-material/Menu";
import GroupIcon from "@mui/icons-material/Group";
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import ErrorIcon from '@mui/icons-material/Error';
import GppMaybeIcon from '@mui/icons-material/GppMaybe';
import {Link} from 'react-router-dom'

const Dashboard = () => {
  const [accordingDashboard, setAccordingDashboard] = useState(false)
  const ref=useRef();

  useEffect(()=>{
    const checkIfClickedOutside = e =>{
      if(accordingDashboard && ref.current && !ref.current.contains(e.target)){
        setAccordingDashboard(false);
      }
    }
    document.addEventListener("mousedown",checkIfClickedOutside)
    return()=>{
      document.removeEventListener("mousedown",checkIfClickedOutside)
    }
  },[accordingDashboard])

   const handleOnClickMenu=(value)=>{
    sessionStorage.setItem('func',value);
   }

  return (
    <div className="w-3/4 text-black p-5 realtive ">
      <div className="w-full bg-slate-950 text-white rounded-lg flex p-3 justify-between items-center" >
        <MenuIcon sx={{cursor:"pointer"}} onClick={()=>{setAccordingDashboard(prev=>!prev)}}  /> 

        <img
          className="w-8 h-8 rounded-3xl border-2"
          src="https://img.freepik.com/premium-photo/question-mark-with-bright-glowing-futuristic-blue-neon-lights-black-background-3d-render_989822-3786.jpg?semt=ais_hybrid&w=740"
          alt="Image"
        />
      </div>

      {
        accordingDashboard && <div ref={ref} className="absolute p-3 bg-slate-950 text-white rounded-xl text-lg font-extralight">
        <div>Hi Welcome to our Gym Management System.</div>
        <p>Feel free to ask any queries</p>
      </div>
      }

      <div className="mt-5 pt-3 bg-slate-100 bg-opacity-50 grid gap-5 grid-cols-3 w-full pb-5 overflow-x-auto h-[80%]">
        
        <Link to={'/member'} className="w-full h-fit border-2 bg-white rounded-lg cursor-pointer">
          <div className="h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

          <div className="py-7 px-5 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white">
            <GroupIcon sx={{ fontSize: "50px", color: "greenyellow" }} />
            <p className="text-xl my-3 font-mono font-semibold">
              Joined Members
            </p>
          </div>
        </Link>

        <Link to={'/specific/monthly'} onClick={()=>handleOnClickMenu("monthlyJoined")} className="w-full h-fit border-2 bg-white rounded-lg cursor-pointer">
          <div className="h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

          <div className="py-7 px-5 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white">
            <SignalCellularAltIcon sx={{ fontSize: "50px", color: "pink" }} />
            <p className="text-xl my-3 font-mono font-semibold">
              Monthly Joined 
            </p>
          </div>
        </Link>

        <Link to={'/specific/expire within 3 days'} onClick={()=>handleOnClickMenu("threeDayExpire")} className="w-full h-fit border-2 bg-white rounded-lg cursor-pointer">
          <div className="h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

          <div className="py-7 px-5 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white">
            <AccessAlarmIcon sx={{ fontSize: "50px", color: "brown" }} />
            <p className="text-xl my-3 font-mono font-semibold">
              Expiring within 3 days
            </p>
          </div>
        </Link>

        <Link to={'/specific/expire within 4-7 days'} onClick={()=>handleOnClickMenu("sevenDayExpire")} className="w-full h-fit border-2 bg-white rounded-lg cursor-pointer">
          <div className="h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

          <div className="py-7 px-5 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white">
            <AccessAlarmIcon sx={{ fontSize: "50px", color: "orange" }} />
            <p className="text-xl my-3 font-mono font-semibold">
            Expiring within 4-7 days
            </p>
          </div>
        </Link>

        <Link to={'/specific/expired'} onClick={()=>handleOnClickMenu("expired")} className="w-full h-fit border-2 bg-white rounded-lg cursor-pointer">
          <div className="h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

          <div className="py-7 px-5 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white">
            <ErrorIcon sx={{ fontSize: "50px", color: "red" }} />
            <p className="text-xl my-3 font-mono font-semibold">
              Expired
            </p>
          </div>
        </Link>

        <Link to={'/specific/inactive'} onClick={()=>handleOnClickMenu("inactive")} className="w-full h-fit border-2 bg-white rounded-lg cursor-pointer">
          <div className="h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

          <div className="py-7 px-5 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white">
            <GppMaybeIcon sx={{ fontSize: "50px", color: "darkred" }} />
            <p className="text-xl my-3 font-mono font-semibold">
              Inactive
            </p>
          </div>
        </Link>
      </div>


      <div className="md:bottom-4 p-4 w-[50%] mb-4 md:mb-0 absolute bg-slate-950 text-white mt-20 rounded-xl text-x1 font-semibold">
      Contact Developer for any Technical Error at +916754342378
      </div>
    </div>
  );
};

export default Dashboard;
