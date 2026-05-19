import React, { useContext, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Login from './Pages/Register'
import Register from './Pages/Login'
import AppRoutes from './Routes/AppRoutes'
import { set } from 'react-hook-form'
import Dashboard from './Pages/Dashboard'
import { Auth } from './Context/AuthContext'
import CreateArticle from './Pages/CreateArticle'

const App = () => {
  let {dark,setDark}=useContext(Auth)
  
  return (
    <div className={`min-h-screen ${ dark? "bg-black text-white" : "bg-[rgb(248,248,248)] text-black"}`}>
      <Navbar />
      <AppRoutes/>
    </div>
  ) 
}

export default App
