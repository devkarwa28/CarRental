import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ViewContactDetail = () => {
  const [data,setData] = useState([])
  const [cName , setName] = useState("")
  const [cEmail, setEmail] = useState("")
  const [cMobile, setMobile] = useState("")
  const [cCity , setCity] = useState("")
  const [cMessage,setMessage] = useState("")

  useEffect(()=>{
    axios.get(`http://localhost:4000/contactDetails`)
    .then((res)=>setData(res.data))
    .catch((err)=>console.log(err))
  })

  return (
    <div className='container px-5 py-5'>
      <h1 className='text-center mb-4'>Contact Details</h1>
        <table className='table table-bordered'>
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Customer E-Mail</th>
                <th>Customer Mobile.No</th>
                <th>Customer City</th>
                <th>Customer Message</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((cutomer)=>{
                  return(
                    <tr>
                      <td>{cutomer.cName}</td>
                      <td>{cutomer.cEmail}</td>
                      <td>{cutomer.cMobile}</td>
                      <td>{cutomer.cCity}</td>
                      <td>{cutomer.cMessage}</td>
                    </tr>
                  )
                })
              }
            </tbody>
        </table>
    </div>
  )
}

export default ViewContactDetail