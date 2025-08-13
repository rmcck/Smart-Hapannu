import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import NavBar from '../src/component/NavBar'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Contactus from './pages/ContactUs'
import axios from 'axios'
import {Toaster }from 'react-hot-toast'




axios.defaults.baseURL = 'http://localhost:8000'
axios.defaults.withCredentials=true

function App() {
  

  return (

    <>
    <NavBar/>
    <Toaster position='bottom-right' toastOptions={{duration:2000}}/>
    <Routes>
     
    <Route path='/' element = {<Home/>}/>
    <Route path='/Register' element = {<Register/>}/>
     <Route path='/Login' element = {<Login/>}/>
    <Route path='/Contactus' element = {<Contactus/>}/>
    </Routes>
    </>
  )
}

export default App
