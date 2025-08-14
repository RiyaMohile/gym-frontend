import React,{useState,useEffect} from "react";
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link, useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
    const [greeting, setGreeting] = useState("");
    const location = useLocation();
    const navigate = useNavigate()


    const greetingMessage =()=>{
        const currentHour = new Date().getHours();
        if(currentHour < 12){
            setGreeting("Good Morning 🌞")
        }
        else if(currentHour < 18){
            setGreeting("Good Afternoon ☀️")
        }
        else if(currentHour < 21){
            setGreeting("Good Evening 🌕")
        }
        else {
            setGreeting("Good Night 🌙")
        }
        
    }

    useEffect(()=>{
        greetingMessage()
    },[])

    const handleLogout=async()=>{
      localStorage.clear()
      navigate('/')
    }
  return (
    <div className="w-1/4 h-[100vh] border-2 bg-slate-950 text-white p-5 font-extralight">
      <div className="text-center text-3xl">{localStorage.getItem("gymName")}</div>
      <div className="flex gap-5 my-5">
        <div className="w-[100px] h-[100px] rounded-lg">
          <img
            className="w-full h-full rounded-full border-2 border-gray-400  "
            src={localStorage.getItem("gymPic")}
            alt="gym pic"
          />
        </div>
        <div>
            <div className="text-2xl">{greeting} </div>
            <div className="text-xl mt-1 font-semibold">admin </div>
        </div>
      </div>

      <div className="mt-10 py-10 border-t-2 border-gray-700">
        <Link to={"/dashboard"} className={`flex items-center gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black hover:border-2 hover:border-white ${location.pathname==="/dashboard"?'border-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500':null}`}>
            <div><HomeIcon sx={{fontSize:"32px"}}/></div>
            <div>Dashboard</div>
        </Link>
        <Link to={"/member"} className={`flex mt-5 items-center gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black hover:border-2 hover:border-white ${location.pathname==="/member"?'border-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500':null}`}>
            <div><GroupIcon sx={{fontSize:"32px"}}/></div>
            <div>Members</div>
        </Link>
        <div onClick={()=>{handleLogout()}} className="flex mt-5 items-center gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black hover:border-2 hover:border-white">
            <div><LogoutIcon sx={{fontSize:"32px"}}/></div>
            <div>Logout</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
