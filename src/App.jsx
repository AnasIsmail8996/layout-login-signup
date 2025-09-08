import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './components/pages/dashboard'
import Login from './components/pages/login'
import SignUp from './components/pages/signup'
import AuthRoute from './components/routes/AuthRoute'
import PrivetRoute from './components/routes/PrivetRoute'

const App = () => {
  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route  element={<AuthRoute />}>
    <Route  path='/'  element={< SignUp /> } />
    <Route  path='/login'  element={< Login />}   />
    </Route>

    <Route element={<PrivetRoute />}>

    <Route  path='/dashboard'  element={<Dashboard />} />
    </Route>
  
  </Routes>
  
  </BrowserRouter>
    </>
  )
}

export default App