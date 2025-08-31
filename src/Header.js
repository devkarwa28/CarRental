import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <>
    <header>
        <div className=' shadow'>
        <nav className='container py-1  d-flex justify-content-between'>
            <div>
                <NavLink  to='/'>
                <img src='./assets/logo.png'/>
                </NavLink>
            </div>

            <div className='d-flex align-items-center'>
                <ul className='d-flex mb-0'>
                    <li><NavLink to='/carsdetails'>Cars</NavLink></li>
                    <li><NavLink to="/services">Services</NavLink></li>
                    <li><NavLink to="/enquiry">Enquiry</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>
            </div>
        </nav>
        </div>
    </header>
    </>
  )
}

export default Header