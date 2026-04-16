import React, { useEffect, useState, useContext } from 'react'
import API from "../../api/axios";
import { Link, useNavigate } from "react-router-dom"
import {AuthContext} from "../../context/AuthProvider"

function Registration({setIsLogin}) {
  const navigate  = useNavigate();
  const { setIsAuth } = useContext(AuthContext);

  const [message, setMessage] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [contact, setContact] = useState("")
  const [image, setImage] = useState(null);

  
    setTimeout(() => {
      setMessage("")
    }, 10000);
  const formHandling = async (e)=>{
    e.preventDefault();
 
  
    const formData = new FormData();
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("contact", contact);
    formData.append("image", image);  
    
    try{
      const res = await API.post('/user/create',formData,{headers: {"Content-Type": "multipart/form-data"}})
      if(res.data.status === true){
        setMessage(res.data.message)
        setIsAuth(true);
        navigate("/dashboard");
      }
      else{
        setMessage(res.data.message)
        navigate("/");
      }
      
    }
    catch(err){
      setMessage({message:"Error found!!"})
      }
    setFirstName("")
    setLastName("")
    setEmail("")
    setPassword("")
    setContact("")
    setImage("");
  }

  return (
    <div>
        <div className="flex justify-center items-start m-8 h-screen w-screen">
      <div className="border-2 border-black rounded-xl p-20"  >
        {message === "" ? "" : <div className="border-2 bg-red-400 text-white rounded ">{message}</div>}
        <h3 className="font-bold text-3xl mb-5 text-center underline">Registration</h3>
        <form onSubmit={(e)=>
          formHandling(e)
          } >
          <div className=''>
            <input onChange={(e)=>
                setFirstName(e.target.value)
              } className="border-2 rounded-xl p-2 mb-4 w-full" type="text" name="firstName" value={firstName} placeholder="Enter First Name " />
          </div>
          <div className=''>
            <input onChange={(e)=>
                setLastName(e.target.value)
              } className="border-2 rounded-xl p-2 mb-4 w-full" type="text" name="lastName" value={lastName} placeholder="Enter Last Name " />
          </div>
          <div className=''>
            <input onChange={(e)=>
                setEmail(e.target.value)
              }  className="border-2 rounded-xl p-2 mb-4 w-full" type="text" name="email" value={email} placeholder="Enter Email" />
          </div>

          <div>
            <input onChange={(e)=>
                setPassword(e.target.value)
              } className="border-2 rounded-xl p-2 mb-4 w-full" type="text" name="password" value={password} placeholder="Enter Password" />
          </div>
          <div>
            <input onChange={(e)=>
                setContact(e.target.value)
              } className="border-2 rounded-xl p-2 mb-4 w-full" type="text" name="contact" value={contact} placeholder="Enter Contact" />
          </div>
          <div>
            <input onChange={(e) => setImage(e.target.files[0])} className="border-2 rounded-xl p-2 mb-4 w-full" type="file" name="image"  />
          </div>
          <div>
            <button className="border-2 rounded-xl p-2 mb-4 bg-black text-white w-full" >Registered</button>
          </div>
          
        </form>

         <div className="mt-4 text-center">
          <span>Already have an account? </span>
          <button
            onClick={() => setIsLogin(true)}
            className="text-blue-600 underline"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Registration