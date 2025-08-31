import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const GetCars = () => {
    const [data,setData] = useState([])
    useEffect(()=>{
        axios.get(`http://localhost:4000/CarsDetail`)
        .then((res)=> setData(res.data))
    })
  return (
    <>
    {
        data.map((car)=>{
            return(
                <div className='col-4'>
                <div className='car-card'> 
                    <div className=''>
                        <img src={car.image} className='w-100' />
                    </div>
                    <div className='p-2'>
                    <div className='car-title d-flex justify-content-between'>
                        <h2>{car.carName} </h2>
                        <h3>₹{car.hourlyRent}<b>/hr</b></h3>
                    </div>
                    <div className='d-flex justify-content-between mt-2'>
                        <div>
                        <span><i class="fa-solid fa-car"></i>{car.transmission}</span>
                        <span><i class="fa-solid fa-gas-pump"></i>{car.fuelType}</span>
                        <span><i class="fa-solid fa-couch"></i>{car.capacity} Seater</span>
                        </div>
                        <h4>₹{car.fixCharge} excluding fees</h4>
                    </div>
                    <div className='dash-border'></div>
                    <div className='d-flex justify-content-between mt-2'>
                        <div className='d-flex align-items-center'>
                        <div className='rating'>
                            {car.rating}<i class="fa-solid fa-star"></i>
                        </div>
                        <div className='trips'>
                            {car.trips}<i class="fa-solid fa-suitcase"></i>
                        </div>
                        </div>

                        <div>
                            <button className='book-now'>Book Now</button>
                            <NavLink to={`/carinfo/${car.id}`}>
                            <button className='know-more'>Know More</button>
                            </NavLink>
                        </div>

                    </div>
                    </div>
                </div>
            </div>
            )
        })
    }
    </>
  )
}

export default GetCars;
