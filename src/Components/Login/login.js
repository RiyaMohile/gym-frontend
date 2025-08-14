import React,{useState} from "react";
import Modal from "../Modal/modal";
import ForgetPassword from "../ForgetPassword/forgetPassword";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import {toast,ToastContainer} from 'react-toastify';


const Login = () => {
  const [loginField, setLoginField] = useState({"userName":"","password":""})

  const [Forgetpassword, setforgetpassword] = useState(false)

  const handleClose=()=>{
    setforgetpassword(prev=>!prev)
  }

  const navigate = useNavigate();
  const handleLogin=async()=>{
    await axios.post('http://localhost:4000/auth/login',loginField,{withCredentials:true}).then((resp)=>{
      // console.log(resp.data);
      localStorage.setItem("gymName",resp.data.Exist.gymName);
      localStorage.setItem("gymPic",resp.data.Exist.profilePic);
      localStorage.setItem("token",resp.data.token);
      localStorage.setItem("isLogin",true);

      navigate('/dashboard')
    }).catch(err=>{
      const errorMessage=err.response.data.error
      // console.log(errorMessage)
toast.error(errorMessage)

    })
    
  }

  const handleOnChange=(event,name)=>{
    setLoginField({...loginField,[name]:event.target.value});

  }
  

  return (
    <div className="w-1/3 p-10 mt-20 ml-20 bg-slate-950 bg-opacity-50 h-fit">
      <div className="font-sans text-white text-center text-3xl"> Login</div>
      <input
        type="text"
        value={loginField.userName}
        onChange={(event)=>{handleOnChange(event,"userName")}}
        className="w-full my-10 p-2 rounded-lg"
        placeholder="enter username"
      />
      <input
        type="password"
        value={loginField.password}
        onChange={(event)=>{handleOnChange(event,"password")}}
        className="w-full mb-10 p-2 rounded-lg"
        placeholder="enter password"
      />
      <div className="p-2 w-[80%] border-2 bg-slate-950 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-slate-950 cursor-pointer" onClick={()=>handleLogin()}>
        Login
      </div>
      <div className="p-2 w-[80%] mt-5 border-2 bg-slate-950 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-slate-950 cursor-pointer " onClick={()=>handleClose()}>
              Forget Password
            </div> 
      {Forgetpassword && <Modal header="Forget Password" handleClose={handleClose} content={<ForgetPassword handleClose={handleClose}/>}/>}
   <ToastContainer/>
    </div>
  );
};

export default Login;
