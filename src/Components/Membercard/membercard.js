import React from 'react'
import CircleIcon from "@mui/icons-material/Circle";
import { Link } from "react-router-dom";

const Membercard = ({item}) => {
  return (
    <Link to={`/member/${item?._id}`} className=" bg-white  cursor-pointer p-3  rounded-lg hover:bg-gradient-to-r from-indigo-500 to-purple-500 hover:text-white ">
    <div className="w-28 h-28 justify-center relative items-center border-2 p-1 rounded-full">
      <img
        className="w-full h-full  rounded-full "
        src={item?.profilePic}
        alt="profile pic"
      />
      <CircleIcon
        className="absolute top-0 left-0"
        sx={{ color:item?.status==="Active"?"greenyellow":"red" }}
      />
    </div>

    <div className="mx-auto mt-5 text-center text-xl font-xl font-semibold font-mono">
      {item?.name}
    </div>
    <div className="mx-auto mt-2 text-center text-xl font-mono">
      {"+91-" + item?.mobileNo}
    </div>
    <div className="mx-auto mt-2 text-center text-xl font-mono">
      Next Bill Date : {item?.nextBillDate.slice(0,10).split('-').reverse().join('-')}
    </div>
  </Link>
  )
}

export default Membercard