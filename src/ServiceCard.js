import axios from 'axios'
import React, { useEffect, useState } from 'react'



const ServiceCard = () => {

    const [data,setData] = useState([])
    useEffect(()=>{
      axios.get(`http://localhost:4000/services`)
      .then((res)=>setData(res.data))
      .catch((err)=>console.log(err))
    })
  return (
    <>
    {
        data.map((ser)=>{
            return(
                <div className='col-4 mb-4'>
                    <div className='service-card h-100'>
                        <h2>{ser.name}</h2>
                        <p>
                        {ser.desc}
                        </p>
                        <button className='btn btn-success'>
                            Know More
                        </button>
                    </div>
                </div>
            )
        })
    }
    </>
  )
}

export default ServiceCard