import React, { useContext, useEffect, useState } from 'react'
import Dashboard from './components/pages/Dashboard'
import Header from "./components/layout/Header"
import {Route, Routes, Navigate } from "react-router-dom"
import {AuthContext} from "../src/context/AuthProvider"
import AuthPage from './components/pages/AuthPage';
import Product from './components/pages/Product'

function App() {
  const { isAuth } = useContext(AuthContext);
  return (
    <div>  
      <Header />
        <Routes> 
          <Route path="/" element={<AuthPage/>} />  
          <Route  path="/dashboard"  element={isAuth ? <Dashboard/> : <Navigate to="/"></Navigate>} /> 
          <Route path="/products" element = { isAuth ? <Product/> : <Navigate to="/"></Navigate>} />
        </Routes>
    </div>
  )
}
export default App
