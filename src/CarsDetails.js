import React from 'react'
import GetCars from './GetCars'

const CarsDetails = () => {
  return (
    <>
    <section className='container-fluid cardetail'>
        <div className='container'>
        <h1 className='text-center mb-4'>Explore Our Wide Range Of Car's</h1>
        <div className='row'>
            <GetCars/>
        </div>
        </div>
    </section>
    </>
  )
}

export default CarsDetails