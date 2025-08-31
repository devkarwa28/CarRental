import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ViewServices = () => {
  const [data,setData] = useState([])
  const [name,setName] = useState("")
  const [desc,setDesc] = useState("")
  const [id,setId] =useState("")

  useEffect(()=>{
    axios.get(`http://localhost:4000/services`)
    .then((res)=>setData(res.data))
    .catch((err)=>console.log(err))
  })
  const deleteService = (sid) =>{
    axios.delete(`http://localhost:4000/services/${sid}`)
    .then(()=>alert('Service Deleted'))
    .catch((err)=>console.log(err))
  }
  const getOneService = (sid) =>{
    axios.get(`http://localhost:4000/services/${sid}`)
    .then((res)=>{
      setName(res.data.name)
      setDesc(res.data.desc)
      setId(res.data.id)
    })
    .catch((err)=>console.log(err))
  }
  const serviceUpdater = (e) =>{
    e.preventDefault();
    axios.put(`http://localhost:4000/services/${id}`,{name,desc})
    .then(()=>alert('Service Updated Succesfully'))
    .catch((err)=>console.log(err))
  }
  return (
    <>
    <div className='container view-service'> 
      <h1>Service Details</h1>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>Service Name</th>
            <th >Description</th>
            <th >Actions</th>
          </tr>

        </thead>
        <tbody>
          {
            data.map((ser,index)=>{
              return(
                <tr key={index}>
                  <td >{ser.name}</td>
                  <td className='service-table-desc'>{ser.desc}</td>
                  <td className='text-center service-table-action'>
                  <button className='btn btn-primary mb-3' onClick={()=>getOneService(ser.id)} >Edit <i class="fa-solid fa-pencil"></i></button>
                  <button className='btn btn-danger' onClick={()=>deleteService(ser.id)}>Delete <i class="fa-solid fa-trash"></i></button>
                  </td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
      <form className='shadow mt-5' onSubmit={serviceUpdater}> 
        <h2>Upadte Service's</h2>
        <input type='text' value={name} name='name' onChange={(e)=>setName(e.target.value)}  placeholder='Enter Service Name' className='form-control mb-4' />
      <textarea name='desc' value={desc} onChange={(e)=>setDesc(e.target.value)}  rows={8} placeholder='Enter Service Description' className='form-control mb-4'>
        
      </textarea>
      <input type='submit' value='Submit' className='btn btn-primary text-center'/>
      </form>
    </div>
    </>
  )
}

export default ViewServices