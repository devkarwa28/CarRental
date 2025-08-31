import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <>
    <footer>
      <div className='container footer-main'>
        <div className='row justify-content-center'>
          <div className='col-4'>
            <h2>Contact Us</h2>
            <p>
              70,Ramasawamy Street,Mahamandir,Hyderabad,Telengana
            </p>
            <h3> needhelp@company.com</h3>
            <h3>+91 7611077344 </h3>
          </div>
          <div className='col-3'>
            <h2>Pages</h2>
            <ul className='ps-0'>
              <li><NavLink to='/carsdetails'>Cars</NavLink></li>
              <li><NavLink to="/services">Services</NavLink></li>
              <li><NavLink to="/enquiry">Enquiry</NavLink></li>
              <li><NavLink to="/contact">Contact Us</NavLink></li>
            </ul>
          </div>
          <div className='col-4'>
            <h2>News Letter</h2>
            <p>
            Subscribe our newsletter to get our latest update & news
            </p>
            <input type='email' className='form-control mb-3'  placeholder=' Enter Your Email'/>
            <input type='submit' className='btn btn-primary' value='Subscribe' />
          </div>
        </div>
      </div>
      <div className='pt-4'>
      <h1 className='text-center mb-3'>Designed & Developed By Dev Karwa</h1>
      <h1 className='text-center'>&copy; All Rights Reserved 2025</h1>
      </div>
    </footer>
    </>
  )
}

export default Footer