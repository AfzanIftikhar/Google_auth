
import Googlelogin from './components/Googlelogin'
import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Pagenotfound from './components/Pagenotfound'
import {GoogleOAuthProvider}  from '@react-oauth/google'

function App() {

    const GoogleAuthWrapper = ()=>{
      return(
        <GoogleOAuthProvider clientId='269255456235-pv94qgg5qh4d8horl782t8dlrqcf4chv.apps.googleusercontent.com'>
          <Googlelogin></Googlelogin>
        </GoogleOAuthProvider>
      )
    }
  
  return (
    <>
    <Routes>

     

      <Route path='/login' element={<GoogleAuthWrapper/>}/>
  

      <Route path='/' element={<Navigate to="/login" />}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='*' element={<Pagenotfound/>}/>
    </Routes>
      
    </>
  )
}

export default App
