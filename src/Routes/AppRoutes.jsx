import React, { useContext } from 'react'
import { Route, Routes } from 'react-router'
import Home from '../components/Home'
import Login from '../Pages/Login'
import Register from '../Pages/Register'
import { Auth } from '../Context/AuthContext'
import Dashboard from '../Pages/Dashboard'
import CreateArticle from '../Pages/CreateArticle'
import ViewArticle from '../components/ViewArticle'
import ProtectedRoutes from '../ProtectedRoutes/ProtectedRoutes'
import PublicRoutes from '../ProtectedRoutes/PublicRoutes'


const AppRoutes = () => {
  let {login,setLogin} = useContext(Auth)
  return (
    <div>
      <Routes>
        <Route path='/home' element={<Home/>} />
        <Route path='/' element={<PublicRoutes/>}> 
        <Route path='/' element={<Login/>} />
        <Route path='/register' element={<Register/>} /></Route>

        <Route path='/' element={<ProtectedRoutes/>}> 

        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/new' element={<CreateArticle/>} />
        <Route path='/blog/:id' element={<ViewArticle/>} /></Route>
        
      </Routes>
    </div>
  )
}

export default AppRoutes
