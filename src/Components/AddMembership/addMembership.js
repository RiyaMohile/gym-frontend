import React,{useState,useEffect} from "react";
import axios from 'axios'
import {toast,ToastContainer} from 'react-toastify'

const AddMember = ({handleClose}) => {
  const [inputField, setInputField] = useState({months:"",price:""});
  const [membership, setMembership] = useState([]);


  const handleOnChange=(event,name)=>{
setInputField({...inputField,[name]:event.target.value})
  }

  const fetchMembership=async()=>{
    await axios.get("http://localhost:4000/plans/get-membership",{withCredentials:true}).then((resp) => {
      // console.log(resp)
      setMembership(resp.data.membership)
      toast.success(resp.data.membership.length+" Membership Fetched")
    }).catch((err) => {
      console.log(err)
      toast.error("something wrong happend")
    });
  }

  useEffect(()=>{
    fetchMembership()
  },[])

  const handlemembership=async()=>{
    await axios.post("http://localhost:4000/plans/add-membership",inputField,{withCredentials:true}).then((resp)=>{
      toast.success(resp.data.message)
      handleClose()
    }).catch((err) => {
      console.log(err)
      toast.error("something wrong happend")
    });
  }

  
  return (
    <div className="w-black">
      <div className="flex flex-wrap gap-5 items-center justify-center">
        
        {
          membership.map((item,index)=>{
            return(
              <div className="text-lg bg-slate-900 text-white border-2 pl-2 pr-2 flex-col gap-3 justify-between pt-2 pb-2 rounded-xl font-semibold hover:bg-gradient-to-r from-indigo-500 to-purple-500">
          <div>{item.months} Months Membership</div>
          <div>Rs {item.price}</div>
        </div>
            )
          })
        }
       
        
        
        </div>

        <hr className="mt-10 mb-10" />
        <div className="flex gap-10 mb-10">
          <input
            className="border-2 rounded-lg text-lg  w-1/3 h-1/3 p-2"
            type="number"
            value={inputField.months}
            onChange={(event)=>{handleOnChange(event,"months")}}
            placeholder="Add N0. of Month"
            id=""
          />
          <input
            className="border-2 rounded-lg text-lg  w-1/3 h-1/3 p-2"
            type="number"
            value={inputField.price}
            onChange={(event)=>{handleOnChange(event,"price")}}
            placeholder="Add Price"
          />
          <div onClick={()=>{handlemembership()}} className="text-lg border-2 p-1 w-auto mt-0 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 to-purple-500">
            Add +
          </div>
        </div>
        <ToastContainer/>
      </div>
    
  );
};

export default AddMember;
