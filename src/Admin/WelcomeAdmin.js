import React from 'react'
import CallAPI from './CallAPI';

const WelcomeAdmin = () => {
  const cars = CallAPI(`http://localhost:4000/CarsDetail`);

  return (
    <>
    <div className='d-flex align-items-center justify-content-center h-100'>
        <h1>Welcome To Dashboard</h1>
    </div>
    {/* <div className=' container'>
    <div className=' row'> 
      <div className=' col-4'>
        <div className=' card py-5'>
          <div className=' car-title'>
            <h2>Cars</h2>
          </div>
          <div className=' card-text'>
            {cars.length}
          </div>
        </div>
      </div>
    </div>
  </div> */}
    </>
  )
}

export default WelcomeAdmin