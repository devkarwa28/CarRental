import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const CarInfo = () => {
    const {id} = useParams()
    const [car,setCar] = useState({})

    useEffect(()=>{
        axios.get(`http://localhost:4000/CarsDetail/${id}`)
        .then((res)=>setCar(res.data))
    })

  return (
    <>
    <div className='container py-5 car-info'>
        <div className='row py-3'>
            <div className='col-6'>
                <img src={car.image}/>
            </div>
            <div className='col-6'>
                <h1>Car Name: <span>{car.carName}</span></h1>
                <h2>Rent: <span>{car.hourlyRent}/hr</span></h2>
                <h2>Fixed Charge:<span>{car.fixCharge}</span></h2>
                <h3>Fuel Type: <span> {car.fuelType}</span></h3>
                <h3>Seating Capacity: <span>{car.capacity} Seater</span></h3>
                <h3>Transmission: <span>{car.transmission}</span></h3>
                <h4>Total Trips: <span>{car.trips}</span></h4>
                <h4>Rating : <span>{car.rating}</span></h4>
            </div>
        </div>
    </div>
    </>
  )
}

export default CarInfo