import React from 'react'

const CarRange = () => {
  return (
    <>
    <section className='car-range'>
        <div className='container'>
            <h1 className='text-center mb-4'>We're Offering Popular Cars Models </h1>
            <div className='row'>
                <div className='col-4'>
                    <div className='car-range-card d-flex'>
                        <div className='w-50 ps-3 pt-4'>
                            <h2>Sedan </h2>
                            <p>Available for Rent</p>
                            <span>View Categories <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                        <div className='w-50 overflow-hidden'>
                            <img src='./assets/carR-1.jpg' className='w-100'/>
                        </div>
                    </div>
                </div>
                <div className='col-4'>
                    <div className='car-range-card d-flex'>
                        <div className='w-50 ps-3 pt-4'>
                            <h2>SUV</h2>
                            <p>Available for Rent</p>
                            <span>View Categories <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                        <div className='w-50 overflow-hidden'>
                            <img src='./assets/carR-2.jpg' className='w-100'/>
                        </div>
                    </div>
                </div>
                <div className='col-4'>
                    <div className='car-range-card d-flex'>
                        <div className='w-50 ps-3 pt-4'>
                            <h2>Jeep</h2>
                            <p>Available for Rent</p>
                            <span>View Categories <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                        <div className='w-50 overflow-hidden'>
                            <img src='./assets/carR-3.jpg' className='w-100'/>
                        </div>
                    </div>
                </div>
                <div className='col-4'>
                    <div className='car-range-card d-flex'>
                        <div className='w-50 ps-3 pt-4'>
                            <h2>Sports</h2>
                            <p>Available for Rent</p>
                            <span>View Categories <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                        <div className='w-50 overflow-hidden'>
                            <img src='./assets/carR-1.webp' className='w-100'/>
                        </div>
                    </div>
                </div>
                <div className='col-4'>
                    <div className='car-range-card d-flex'>
                        <div className='w-50 ps-3 pt-4'>
                            <h2>Luxury</h2>
                            <p>Available for Rent</p>
                            <span>View Categories <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                        <div className='w-50 overflow-hidden'>
                            <img src='./assets/carR-5.jpg' className='w-100'/>
                        </div>
                    </div>
                </div>
                <div className='col-4'>
                    <div className='car-range-card d-flex'>
                        <div className='w-50 ps-3 pt-4'>
                            <h2>Ultra Luxury</h2>
                            <p>Available for Rent</p>
                            <span>View Categories <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                        <div className='w-50 overflow-hidden'>
                            <img src='./assets/carR-6.jpeg' className='w-100'/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default CarRange