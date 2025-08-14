import React, { useState } from "react";
import "./signup.css";
import axios from "axios";
import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";
import { ToastContainer, toast } from "react-toastify";

const Signup = () => {
  const [loaderImage, setLoaderImage] = useState(false);
  const [signField, setSignField] = useState({
    userName: "",
    password: "",
    email: "",
    profilePic:
      "https://5.imimg.com/data5/OR/QE/MY-33538270/gym-dumbbells-500x500.jpg",
    gymName: "",
  });

  const handleOnChange = (event, name) => {
    setSignField({ ...signField, [name]: event.target.value });
  };

  // in cloudinary this is the syntax for api call
  //for the backend
  const uploadImage = async (event) => {
    setLoaderImage(true);
    // console.log("uploading");
    const files = event.target.files;
    const data = new FormData();
    data.append("file", files[0]);

    data.append("upload_preset", "gym-management");

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dmdcgjwrb/image/upload",
        data
      );
      setLoaderImage(false);
      // console.log(response);

      //for show in the frontend
      const imageUrl = response.data.url;
      setSignField({ ...signField, ["profilePic"]: imageUrl });
    } catch (error) {
      setLoaderImage(false);
      console.log(error);
    }
  };

  const handleRegister = async () => {
    await axios
      .post("http://localhost:4000/auth/register", signField)
      .then((resp) => {
        const successMsg=resp.data.message;
        toast.success(successMsg)
      })
      .catch((err) => {
        const errorMessage = err.response.data.error;
        // console.log(errorMessage)
        toast.error(errorMessage);
      });
  };

  return (
    <div className="customSignup w-1/3 p-10 mt-20 ml-20 bg-slate-950 bg-opacity-50 h-[450px] overflow-y-auto">
      <div className="font-sans text-white text-center text-3xl"> Register</div>
      <input
        type="text"
        value={signField.email}
        onChange={(event) => {
          handleOnChange(event, "email");
        }}
        className="w-full my-10 p-2 rounded-lg"
        placeholder="enter email"
      />
      <input
        type="text"
        value={signField.gymName}
        onChange={(event) => {
          handleOnChange(event, "gymName");
        }}
        className="w-full mb-10 p-2 rounded-lg"
        placeholder="enter gym name"
      />
      <input
        type="text"
        value={signField.userName}
        onChange={(event) => {
          handleOnChange(event, "userName");
        }}
        className="w-full mb-10 p-2 rounded-lg"
        placeholder="enter username"
      />
      <input
        type="password"
        value={signField.password}
        onChange={(event) => {
          handleOnChange(event, "password");
        }}
        className="w-full mb-10 p-2 rounded-lg"
        placeholder="enter password"
      />
      <input
        type="file"
        onChange={(e) => {
          uploadImage(e);
        }}
        className="w-full mb-10 p-2 rounded-lg"
      />
      {loaderImage && (
        <Stack sx={{ width: "100%", color: "grey.500" }} spacing={2}>
          <LinearProgress color="secondary" />
        </Stack>
      )}
      <img src={signField.profilePic} className="mb-10 h-[200px] w-[250px]" />
      <div
        className="p-2 w-[80%] border-2 bg-slate-950 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-slate-950 cursor-pointer"
        onClick={() => handleRegister()}
      >
        Register
      </div>
      <ToastContainer />
    </div>
  );
};

export default Signup;
