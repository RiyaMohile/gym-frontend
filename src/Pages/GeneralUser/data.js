 import axios from "axios";

 const getMonthlyJoined=async()=>{
    try{
        const response=await axios.get('http://localhost:4000/members/monthly-member',{withCredentials: true});
        return response.data;

    }catch(err){
        console.log("error fetching data",err);
        throw err
    }
 }
 const threeDayExpire=async()=>{
    try{
        const response=await axios.get('http://localhost:4000/members/expiring3Days-member',{withCredentials: true});
        return response.data;

    }catch(err){
        console.log("error fetching data",err);
        throw err
    }
 }
 const sevenDayExpire=async()=>{
    try{
        const response=await axios.get('http://localhost:4000/members/expiring4-to7-days-member',{withCredentials: true});
        return response.data;

    }catch(err){
        console.log("error fetching data",err);
        throw err
    }
 }
 const Expired=async()=>{
    try{
        const response=await axios.get('http://localhost:4000/members/expired-member',{withCredentials: true});
        return response.data;

    }catch(err){
        console.log("error fetching data",err);
        throw err
    }
 }
 const Inactive=async()=>{
    try{
        const response=await axios.get('http://localhost:4000/members/inactive-member',{withCredentials: true});
        return response.data;

    }catch(err){
        console.log("error fetching data",err);
        throw err
    }
 }

 export {getMonthlyJoined,threeDayExpire,sevenDayExpire,Expired,Inactive}