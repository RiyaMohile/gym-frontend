import React, { useState, useEffect } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router-dom";
import Switch from "react-switch";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const MemberDetail = () => {
  const [status, setStatus] = useState("Pending");
  const [renew, setRenew] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [membership, setMembership] = useState([]);
  const [planMember, setPlanMember] = useState("");

  useEffect(() => {
    fetchData();
    fetchMembership();
  }, []);

  const fetchMembership = async () => {
    axios
      .get("http://localhost:4000/plans/get-membership", {
        withCredentials: true,
      })
      .then((resp) => {
        setMembership(resp.data.membership);
        setPlanMember(resp.data.membership[0]._id);
      })
      .catch((err) => {
        console.log(err);
        toast.error("something went wrong");
      });
  };

  const fetchData = async () => {
    await axios
      .get(`http://localhost:4000/members/get-member/${id}`, {
        withCredentials: true,
      })
      .then((resp) => {
        // console.log(resp);
        setData(resp.data.members);
        setStatus(resp.data.members.status);
        toast.success(resp.data.message);
      })
      .catch((err) => {
        console.log(err);
        toast.error("something went wrong");
      });
  };
  const handleSwitchBtn = async () => {
    let statuss = status === "Active" ? "Pending" : "Active";
    await axios
      .post(
        `http://localhost:4000/members/change-status/${id}`,
        {status:statuss},
        { withCredentials: true }
      )
      .then((resp) => {
        toast.success("stautus changed");
      })
      .catch((err) => {
        console.log(err);
        toast.error("something went wrong");
      });
    setStatus(statuss);
  };

  const isDateInPast = (inputDate) => {
    const today = new Date();
    const givenDate = new Date(inputDate);
    return givenDate < today;
  };

  const handleOnChangeSelect = (e) => {
    let value = e.target.value;
    setPlanMember(value);
  };
  // console.log(planMember)

  const handleRenewSaveBtn = async () => {
    await axios
      .put(
        `http://localhost:4000/members/update-member-plan/${id}`,
        { membership: planMember },
        { withCredentials: true }
      )
      .then((resp) => {
        setData(resp.data.member);
        toast.success(resp.data.message);
      })
      .catch((err) => {
        toast.error("something went wrong");
        console.log(err);
      });
  };

  return (
    <div className="w-3/4 text-black p-5  ">
      <div
        onClick={() => {
          navigate(-1);
        }}
        className="border-2 w-fit text-xl text-white cursor-pointer font-sans p-2 rounded-xl bg-slate-900"
      >
        <ArrowBackIcon /> Go Back
      </div>
      <div className="mt-10 p-2 border-2 border-slate-200 rounded-lg">
        <div className="w-[100%] h-fit flex">
          <div className="w-1/3 mx-auto mr-5  ">
            <img src={data?.profilePic} className="mx-auto w-full ml-7 mt-9 " />
          </div>
          <div className="w-px bg-slate-300 ml-10"></div>
          <div className="w-2/3 mt-5 text-xl p-5 ml-10">
            <div className="mt-1 mb-2 text-2xl ">Name: {data?.name}</div>
            <div className="mt-1 mb-2 text-2xl ">Mobile: {data?.mobileNo}</div>
            <div className="mt-1 mb-2 text-2xl ">Address: {data?.address}</div>
            <div className="mt-1 mb-2 text-2xl ">
              Joined Bill Date:
              {data?.createdAt.slice(0,10).split("-").reverse().join("-")}
            </div>
            <div className="mt-1 mb-2 text-2xl ">
              Next Bill Date:
              {data?.nextBillDate.slice(0,10).split("-").reverse().join("-")}
            </div>
            <div className="mt-1 mb-2 text-2xl ">
              Status :
              <Switch
                onColor="#6366F1"
                checked={status === "Active"}
                onChange={() => {
                  handleSwitchBtn();
                }}
              />
            </div>
            {isDateInPast(data?.nextBillDate) && 
              <div
                onClick={() => {
                  setRenew((prev) => !prev);
                }}
                className={`mt-1 rounded-lg p-3 border-2 border-slate-900 text-center ${
                  renew && status === "Active"
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                    : null
                } w-full md:w-1/2 cursor-pointer hover:text-white hover:bg-gradient-to-r from-indigo-500 to-purple-500`}
              >
                Renew
              </div>
            }

            {renew && status === "Active" ? (
              <div className=" p-3 mt-5 h-fit w-[100%] border-t-2 border-gray-200">
                <div className="w-full">
                  <div className="my-5 ">
                    <div>Membership</div>
                    <select
                      value={planMember}
                      onChange={handleOnChangeSelect}
                      className="w-[80%] border-2 p-2 rounded-lg"
                    >
                      {membership.map((item, index) => {
                        return (
                          <option value={item._id}>
                            {item.months} Months Membership
                          </option>
                        );
                      })}
                    </select>
                    <div
                      className={`mt-3 rounded-lg border-2 border-slate-900 text-center w-1/4 p-1 h-10 mx-auto cursor-pointer hover:text-white hover:bg-gradient-to-r from-indigo-500 to-purple-500 `}
                      onClick={() => {
                        handleRenewSaveBtn()
                      }}
                    >
                      Save
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
        {/* </div> */}
      </div>
      <ToastContainer />
    </div>
  );
};

export default MemberDetail;
