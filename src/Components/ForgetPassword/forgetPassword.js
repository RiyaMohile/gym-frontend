import React, { useState } from "react";
import Loader from "../Loader/loader";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const ForgetPassword = ({ handleClose }) => {
  const [emailSubmit, setEmailSubmit] = useState(false);
  const [otpValidate, setOtpValidate] = useState(false);
  const [loader, setLoader] = useState(false);
  
  const [contentVal, setContentVal] = useState("Submit Your Email");
  const [inputField, setInputField] = useState({
    email: "",
    otp: "",
    newPassword: "",
  });

  const handleSubmit = () => {
    if (!emailSubmit) {
      sendOtp();
    } else if (emailSubmit && !otpValidate) {
      verifyOTP();
    }
      else{
      resetPassword();
      }
    }
  ;

  const verifyOTP = async () => {
    setLoader(true);
    await axios
      .post("http://localhost:4000/auth/reset-password/checkOtp", {
        email: inputField.email,
        otp: inputField.otp,
      })
      .then((resp) => {
        setOtpValidate(true);
        setContentVal("Submit Your New Password");
        toast.success(resp.data.message);
        setLoader(false);
      })
      .catch((err) => {
        toast.error("some technical issue while sending mail");
        console.log(err);
        setLoader(false);
      });
  };

  const resetPassword = async () => {
    setLoader(true);
    await axios
      .post("http://localhost:4000/auth/reset-password", {
        email: inputField.email,
        newPassword: inputField.newPassword,
      })
      .then((resp) => {
        toast.success(resp.data.message);
        setLoader(false);
        handleClose(); 
      })
      .catch((err) => {
        toast.error("some technical issue while sending mail");
        console.log(err);
        setLoader(false);
       
      });
  };

  const sendOtp = async () => {
    setLoader(true);

    await axios
      .post("http://localhost:4000/auth/reset-password/sendOtp", {
        email: inputField.email,
      })
      .then((resp) => {
        setEmailSubmit(true);
        setContentVal("Submit Your OTP");
        toast.success(resp.data.message);
        setLoader(false);
      })
      .catch((err) => {
        toast.error("some technical issue while sending mail");
        console.log(err);
        setLoader(false);
      });
  };
  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };
  // console.log(inputField);
  return (
    <div className="w-full">
      <div className="w-full mb-5">
        <div>Enter Your Email</div>
        <input
          type="text"
          value={inputField.email}
          onChange={(event) => {
            handleOnChange(event, "email");
          }}
          className="w-2/3 p-2 rounded-lg border-2 border-slate-400"
          placeholder="enter email"
        />
      </div>
      {emailSubmit && (
        <div className="w-full mb-5">
          <div>Enter Your OTP</div>
          <input
            type="text"
            value={inputField.otp}
            onChange={(event) => {
              handleOnChange(event, "otp");
            }}
            className="w-2/3 p-2 rounded-lg border-2 border-slate-400"
            placeholder="enter otp"
          />
        </div>
      )}
      {otpValidate && (
        <div className="w-full mb-5">
          <div>Enter Your New Password</div>
          <input
            type="password"
            value={inputField.newPassword}
            onChange={(event) => {
              handleOnChange(event, "newPassword");
            }}
            className="w-2/3 p-2 rounded-lg border-2 border-slate-400"
            placeholder="enter new password"
          />
        </div>
      )}
      <div
        className="bg-slate-800 text-white mx-auto w-2/3 p-3 rounded-lg text-center font-semibold cursor-pointer hover:bg-white hover:text-slate-950 border-2 border-slate-400"
        onClick={() => handleSubmit()}
      >
        {contentVal}
      </div>
      {loader && <Loader />}
      <ToastContainer />
    </div>
  );
};

export default ForgetPassword;
