import React, { useState, useContext } from 'react'
import Logo from './Logo'
import { Link,useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthProvider'
import API from "../../api/axios"

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    background: "#fff",
    padding: "50px",
    borderRadius: "10px",
    textAlign: "center",
  },
};
function Header() {  
    const navigate  = useNavigate();
  const { setIsAuth,isAuth } = useContext(AuthContext);
  const [showPopup, setShowPopup] = useState(false);
  const handleLogout = async ()=>{
   const res =  await API.get("/user/logout",{
      withCredentials: true,
    })
    setIsAuth(false)
    setShowPopup(false)
    navigate("/");
  }

  
  return (
    <div className='flex justify-between items-start bg-white px-10 py-5'>      
      <div className='ml-10'><Logo/></div>
      {        
       isAuth ? <div className="">        
            <Link className="p-3" to ="/dashboard" >Home</Link>
            <Link className="p-3" to ="/products">Products</Link> 
            <a className="p-3"></a>   
            <button onClick={() => setShowPopup(true)}>Logout</button> 
          </div> 
        :
        <Link  to ="/" className="p-3" ></Link>
      }

      {showPopup && (
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <h3>Are you sure you want to logout?</h3>            
            <button className='border-2 border-green-200 px-2 py-1 bg-green-200 rounded mr-2' onClick={handleLogout} >Yes</button>
            <button  className='border-2 border-red-200 px-2 py-1 bg-red-200 rounded mr-2' onClick={() => setShowPopup(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Header