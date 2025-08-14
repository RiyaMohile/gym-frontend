import React, { useState, useEffect } from "react";
import axios from "axios";
import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";
import { toast, ToastContainer } from "react-toastify";

const AddMember = () => {
  const [loaderImage, setLoaderImage] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [membershipList, setMembershipList] = useState([]);
  const [inputField, setInputField] = useState({
    name: "",
    mobileNo: "",
    address: "",
    joiningDate: "",
    profilePic:
      "https://th.bing.com/th/id/OIP.gj6t3grz5no6UZ03uIluiwHaHa?rs=1&pid=ImgDetMain",
  });

  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };
  // console.log(inputField);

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
      // console.log(response);
      setLoaderImage(false);

      //for show in the frontend
      const imageUrl = response.data.url;
      setInputField({ ...inputField, ["profilePic"]: imageUrl });
    } catch (error) {
      console.log(error);
      setLoaderImage(false);
    }
  };

  const fetchMembership = async () => {
    await axios
      .get("http://localhost:4000/plans/get-membership", {
        withCredentials: true,
      })
      .then((resp) => {
        setMembershipList(resp.data.membership);
        if (resp.data.membership.length === 0) {
          return toast.error("no any membership added yet", {
            className: "text-lg",
          });
        } else {
          let a = resp.data.membership[0]._id;
          setSelectedOption(a);
          setInputField({ ...inputField, membership: a });
        }
      })
      .catch((err) => {
        console.log(err);
        toast.error("something wrong happend");
      });
  };

  useEffect(() => {
    // console.log(inputField);
    fetchMembership();
  }, []);

  const handleChangeSelected = (event) => {
    let value = event.target.value;
    setSelectedOption(value);
    setInputField({ ...inputField, membership: value });
  };

  const handleRegisterButton = async () => {
    await axios
      .post("http://localhost:4000/members/register-member", inputField, {
        withCredentials: true,
      })
      .then((res) => {
        toast.success("added successfully");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      })
      .catch((err) => {
        console.log(err);
        toast.error("something wrong happen");
      });
  };

  return (
    <div className="text-black">
      <div className="grid gap-5 grid-cols-2 ">
        <input
          type="text"
          value={inputField.name}
          onChange={(event) => {
            handleOnChange(event, "name");
          }}
          className="border-2 rounded-md w-[90%] pl-3 pr-3 pb-2 pt-2  text-lg border-slate-400 h-12"
          placeholder="Name of the Joinee"
        />
        <input
          type="text"
          value={inputField.mobileNo}
          onChange={(event) => {
            handleOnChange(event, "mobileNo");
          }}
          className="border-2 rounded-md w-[90%] pl-3 pr-3 pb-2 pt-2  text-lg border-slate-400 h-12"
          placeholder="Mobile No. "
        />
        <input
          type="text"
          value={inputField.address}
          onChange={(event) => {
            handleOnChange(event, "address");
          }}
          className="border-2 rounded-md w-[90%] pl-3 pr-3 pb-2 pt-2  text-lg border-slate-400 h-12"
          placeholder="Enter Address "
        />
        <input
          type="date"
          value={inputField.joiningDate}
          onChange={(event) => {
            handleOnChange(event, "joiningDate");
          }}
          className="border-2 rounded-md w-[90%] pl-3 pr-3 pb-2 pt-2  text-lg border-slate-400 h-12"
        />
        <select
          value={selectedOption}
          onChange={handleChangeSelected}
          className="border-2 rounded-md w-[90%] pl-3 pr-3 pb-2 pt-2 border-slate-400 h-12 placeholder:text-gray"
        >
          {membershipList.map((item, index) => {
            return (
              <option key={index} value={item._id}>
                {item.months} Months Membership
              </option>
            );
          })}
        </select>
        <input
          type="file"
          onChange={(e) => {
            uploadImage(e);
          }}
        />

        <div className="w-[100px] h-[100px]">
          <img
            src={inputField.profilePic}
            className="w-full h-full rounded-full"
          />
          {loaderImage && (
            <Stack sx={{ width: "100%", color: "grey.500" }} spacing={2}>
              <LinearProgress color="secondary" />
            </Stack>
          )}
        </div>
        <div
          onClick={() => handleRegisterButton()}
          className="p-3 border-2 w-28 text-lg h-14 text-center  bg-slate-900 text-white rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 to-purple-500"
        >
          Register
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default AddMember;
