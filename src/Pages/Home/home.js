import React from "react";
import Login from "../../Components/Login/login";
import Signup from "../../Components/Signup/signup";

const Home = () => {
  return (
    <div className="w-full h-[100vh]">
      <div className="border-2 border-slate-800 bg-slate-800 text-white p-5 font-semibold text-xl">
      
        Welcome To Gym Management System
      </div>
      <div className='w-full bg-cover flex justify-center h-[100%] bg-[url("https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?cs=srgb&dl=pexels-willpicturethis-1954524.jpg&fm=jpg")]'>
        <div className="w-full lg:flex gap-40">
          <Login />

          <Signup />
        </div>
      </div>
    </div>
  );
};

export default Home;
