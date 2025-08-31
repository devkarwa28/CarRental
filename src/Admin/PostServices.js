import axios from 'axios'
import React, { useState } from 'react'

const PostServices = () => {
  const [name,Setname] = useState("")
  const [desc,setDesc] = useState("")
  
  const submitService = (e) =>{
    e.preventDefault();
    axios.post(`http://localhost:4000/services`,{name,desc})
    .then((res)=>alert('Services Added'))
    .catch((err)=>console.log(err))
  }
  return (
    <>
    <div className='container post-service mt-5 px-5 py-5'>
    <h1 className='text-center'>Add Services</h1>
    <form onSubmit={submitService} className='w-50 m-auto shadow p-4'>
      <input type='text' name='name' onChange={(e)=>Setname(e.target.value)} placeholder='Enter Service Name' className='form-control mb-4' />
      <textarea name='desc' onChange={(e)=>setDesc(e.target.value)} rows={8} placeholder='Enter Service Description' className='form-control mb-4'>
        
      </textarea>
      <input type='submit' value='Submit' className='btn btn-primary text-center'/>
    </form>
    </div>
    </>
  )
}

export default PostServices