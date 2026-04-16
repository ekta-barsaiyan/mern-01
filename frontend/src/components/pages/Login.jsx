import React, { useEffect, useState, useContext } from 'react'
import API from "../../api/axios";
import { useNavigate } from "react-router-dom"
import {AuthContext} from "../../context/AuthProvider"

function Login({setIsLogin}) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const navigate  = useNavigate();
  const { setIsAuth } = useContext(AuthContext);

  setTimeout(() => {
     setMessage("")
  }, 10000);
  
  const formHandler= async (e)=>{
    e.preventDefault();
       try{
           const res = await API.post('/user/loginCheck', {email,password});
            if (res.data.status == true) {
              setIsAuth(true);
            }
           setMessage(res.data.message)
           navigate("/dashboard");
       }
       catch(err){
          console.log(err)
       }
     setPassword("")
     setEmail("")
     
   
  }
  return (
    <div className="flex justify-center items-start m-8 h-screen w-screen underline">
      <div className="border-2 border-black rounded-xl p-20"  >

      
        {message === "" ? "" : <div className="border-2 bg-red-400 text-white rounded ">{message}</div>}

        <h3 className="font-bold text-3xl mb-5 text-center">Login</h3>
        <form onSubmit={(e)=>{
          formHandler(e)
        }}>
          <div>
            <input onChange={(e)=>
              setEmail(e.target.value)
            } className="border-2 rounded-xl p-2 mb-4 w-full" type="text" name="email" value={email} placeholder="Enter Email " />
          </div>
          <div>
            <input onChange={(e)=>
              setPassword(e.target.value)
            }  className="border-2 rounded-xl p-2 mb-4 w-full" type="text" name="password" value={password} placeholder="Enter Password" />
          </div>
          <div>
            <button className="border-2 rounded-xl p-2 mb-4 hover:bg-gray-800 bg-black text-white w-full" >Login</button>
          </div>
          
        </form>

        <div className="mt-4 text-center">
          <span>Don't have an account? </span>
          <button
            onClick={() => setIsLogin(false)}
            className="text-blue-600 underline"
          >
            Register
          </button>
        </div>
       </div>
    </div>
  )
}

export default Login
