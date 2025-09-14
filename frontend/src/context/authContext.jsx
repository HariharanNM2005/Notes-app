import axios from "axios";
import { createContext, useEffect, useState } from "react";
export const AuthContext=createContext(null);
export const AuthProvider=({children})=>{
    const[user,setUser]=useState(null);
    const[loading,setLoading]=useState(true);
    const fetchUser=async()=>{
        try {
            const response=await axios.get("http://localhost:5000/api/auth/me",{withCredentials:true});
            setUser(response.data);
            console.log(user);
            
        } catch (error) {
            setUser(null);
            console.log(err);
        }finally{
            setLoading(false);
        }
    }
    const login=async(userData)=>{
        try {
           const response=await axios.post("http://localhost:5000/api/auth/login",userData,{withCredentials:true});
           if(response.data.message==="login successfully") {
            fetchUser();
            return true;
           }
           return false;
        } catch (error) {
            setUser(null);
            console.log(error);
        }
    }
    const logout=async()=>{

         try {
           const response=await axios.post("http://localhost:5000/api/auth/logout",{},{withCredentials:true});
          setUser(null);
        
        } catch (error) {
            setUser(null);
            console.log("Logout error:",error);
        }
    }
useEffect(()=>{
    fetchUser();
},[]);
return <AuthContext.Provider value={{user,login,loading,logout}}>{children}</AuthContext.Provider>

}