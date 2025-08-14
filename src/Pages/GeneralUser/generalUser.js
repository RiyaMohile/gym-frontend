import React, { useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link } from "react-router-dom";
import Membercard from "../../Components/Membercard/membercard";
import { getMonthlyJoined, threeDayExpire,sevenDayExpire, Expired, Inactive} from "./data";

const GeneralUser = () => {
  const [header, setHeader] = useState("");
  const [data, setData] = useState([])

  useEffect(() => {
    const func = sessionStorage.getItem("func");
    functionCall(func);
  }, []);
  const functionCall = async (func) => {
    switch (func) {
      case "monthlyJoined":
        setHeader("Monthly Joined Members");
        var datas=await getMonthlyJoined();
        setData(datas.members)
        break;
      case "threeDayExpire":
        setHeader("Expiring within 3 days");
        var datas=await threeDayExpire();
        setData(datas.members)
        break;
      case "sevenDayExpire":
        setHeader("Expiring within 4-7 days");
        var datas=await sevenDayExpire();
        setData(datas.members)
        break;
      case "expired":
        setHeader("Expired");
        var datas=await Expired();
        setData(datas.members)
        break;
      case "inactive":
        setHeader("Inactive");
        var datas=await Inactive();
        setData(datas.members)
        break;
    }
  };

  return (
    <div className="text-black p-5 w-3/4  flex-col h-[100vh]">
      
      <div className=" w-full flex items-center bg-slate-950 rounded-lg overflow-hidden  p-3">
      <Link to={"/dashboard"} className="text-white" >
        <ArrowBackIcon />
        
      </Link>
        <input
          type="text"
          placeholder="Search by Name or Mobile no."
          className="w-full bg-transparent text-white px-4 py-2 outline-none placeholder-gray-400"
        />
        <div className="px-4 py-2 bg-slate-950 hover:bg-slate-800 cursor-pointer flex items-center justify-center">
          <SearchIcon sx={{ fontSize: 30, color: "white" }} />
        </div>
      </div>

      <div className="mt-5 text-xl text-slate-900">
        {header}
      </div>
      <div className="mt-5 p-5 grid gap-2 grid-cols-3 overflow-y-auto  rounded-lg h-[80%]  bg-slate-200">
       {
        data.map((item,index)=>{
              return(
                <Membercard item={item}/>
              )
        })
       }
      </div>
    </div>
  );
};

export default GeneralUser;
