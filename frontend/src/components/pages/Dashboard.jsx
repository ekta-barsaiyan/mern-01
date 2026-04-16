import React, { useEffect, useState }from 'react'
import Header from '../layout/Header'
import Banner from './Banner'
import axios from "axios";

function Dashboard(isAuth) {
      const [data, setData] = useState([]);    
      useEffect(() => {
        axios.get("http://localhost:3000/user/userList")
          .then((res) => {
            setData(res.data.lists);
          })
          .catch((err) => {
            console.error(err);
          });
      }, []);
    
  return (
    <div>
         <Banner/>
         {/* {data.map((user,idx) => (
            <div key={idx}>
                <h3>{user.firstName}</h3>
                <p>{user.email}</p>
            </div>
            ))} */}
    </div>
  )
}

export default Dashboard