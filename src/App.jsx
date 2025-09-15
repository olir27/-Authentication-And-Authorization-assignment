import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Signinpage from './components/signinpage'
import "./components/style.css/signin.css"
import Signuppage from './components/signuppage'
import "./components/style.css/signup.css"
import { Route, Routes } from 'react-router-dom'

function App() {


  return (
    <>
    
      <Routes>
      <Route path="/" element={<Signinpage />} />
      <Route path='/signin' element={<Signinpage></Signinpage>}/>
      <Route path='/signup' element={<Signuppage></Signuppage>}/>
     </Routes>

     
    </>
    
  )
}

export default App
