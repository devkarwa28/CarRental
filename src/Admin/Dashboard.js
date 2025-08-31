import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <>
    <div className='container-fluid px-0'>
    <div className='dashboard d-flex'>
        <aside className='px-0'>
          <NavLink to='addcar'>
            <button>
              Add Car
            </button>
          </NavLink>
          <NavLink to='viewcar'>
            <button>
              View Car
            </button>
          </NavLink>
          <NavLink to='addservice'>
            <button>
              Add Services
            </button>
          </NavLink>
          <NavLink to='viewservice'>
            <button>
              View Service
            </button>
          </NavLink>
          <NavLink to='viewcontactdetail'>
            <button>
              View Contact Details
            </button>
          </NavLink>
        </aside>
        
        <main className='px-0'>
          <Outlet />
        </main>
    </div>
    </div>
    </>
  )
}

export default Dashboard