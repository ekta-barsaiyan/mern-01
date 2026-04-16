import React, { createContext, useState,useEffect } from 'react'

export const AuthContext = createContext();
import API from "../api/axios"

function  AuthProvider ({children}) {
  
useEffect(() => {
const isLoggedUser = async ()=>{  
  try{
      const AuthData = await API.get('/user/verify',{
        withCredentials: true
      });
      setIsAuth(AuthData.data.status)
      setAuthData(AuthData.data.user)
  }

  catch(err){
    setIsAuth(false)
    setAuthData("null")
  }
}
isLoggedUser();
}, []);

   const [isAuth, setIsAuth] = useState(false)
   const [authData, setAuthData] = useState("null")
  // isLoggedUser(setIsAuth,setAuthData)

  return (
    <div>
      <AuthContext.Provider value={{isAuth,authData,setIsAuth}}>
      {children}
      </AuthContext.Provider>
      </div>
  )

  
}

export default AuthProvider