import React from 'react'
import ServiceCard from './ServiceCard'

const ServicesDetails = () => {
  return (
    <>
    <section className='container-fluid services-detail'>
        <div className='container'>
            <h1>Services We Provide</h1>
            <div className='row'>
                <ServiceCard/>
            </div>
        </div>
    </section>
    </>
  )
}

export default ServicesDetails