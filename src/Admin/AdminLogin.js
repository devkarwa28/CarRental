import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AdminLogin = () => {
  const [detail,setDetail] = useState({})
  const navigate = useNavigate()
  const updateDetail = (e) =>{
    setDetail({...detail,[e.target.name]: e.target.value})
  }
  const loginCheck = (e) =>{
    e.preventDefault();
    const {username , password} = detail;
    if(username === "admin" && password === "root"){
      navigate(`/dashboard`)
    }
    else{
      alert('Invalid Login')
    }
  }
  return (
    <div className='d-flex justify-content-center align-item-center py-5 h-100'>
        <form className='w-25 shadow p-4' onSubmit={loginCheck}>
            <h1>Admin Login</h1>
            <input type='text' className='form-control mb-3' name='username' placeholder='Enter Admin Name' onChange={updateDetail}/>
            <input type='password' className='form-control mb-3' name='password' placeholder='Enter Password' onChange={updateDetail}/>
            <input type='submit' value='Login' className='btn btn-success' />
        </form>
    </div>
  )
}

export default AdminLogin