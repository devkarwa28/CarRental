import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import PostCars from './Admin/PostCars'
import ViewCars from './Admin/ViewCars'
import Services from './Services'
import Dashboard from './Admin/Dashboard'
import PostServices from './Admin/PostServices'
import ViewServices from './Admin/ViewServices'
import WelcomeAdmin from './Admin/WelcomeAdmin'
import CarsDetails from './CarsDetails'
import AdminLogin from './Admin/AdminLogin'
import ContactUs from './ContactUs'
import ViewContactDetail from './Admin/ViewContactDetail'
import CarInfo from './CarInfo'

const Routing = () => {
  return (
    <Routes>
        <Route  path='/' element={<Home/>}/>
        <Route path='/carsdetails' element={<CarsDetails/>}/>
        <Route path='/carinfo/:id' element={<CarInfo/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/contact' element={<ContactUs/>} />
        <Route path='/dashboard' element={<Dashboard/>}>
           <Route path='' element={<WelcomeAdmin/>}/>
          <Route path='addcar' element={<PostCars/>}/>
          <Route path='viewcar' element={<ViewCars/>}/>
          <Route path='addservice' element={<PostServices/>}/>
          <Route path='viewservice' element={<ViewServices/>}/>
          <Route path='viewcontactdetail' element={<ViewContactDetail/>}/>
        </Route>
        <Route path='/admin' element={<AdminLogin/>}/>
    </Routes>
  )
}

export default Routing