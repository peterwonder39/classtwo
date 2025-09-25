
import React from 'react'
// import Newsection from './components/Newsection'
// import Navbar  from './components/Navbar'
import Herosection from './components/Herosection'
import Products from './Products'
import Profile from './components/Profile'
import Contact from './pages/contact'
import Api from './pages/Api'
import {Route, Routes,Navigate}   from 'react-router-dom'
import Formik from './pages/formik'
import Signin from './Signin'
import Signup from './Signup'

const App = () => {
  let token = localStorage.token
  return (
    <>
    <Routes>
      <Route path='/' element={<Herosection/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/api' element={<Api/>}/>
      <Route path='*' element={<Navigate to='/'/>}/>
      <Route path='/signin' element={token ? <Navigate to='/'/> : <Signin/>}/>
      <Route path='/signup' element={token ? <Navigate to='/'/> : <Signup/>}/>
      
      
    </Routes>

    </>
  )
}

export default App
