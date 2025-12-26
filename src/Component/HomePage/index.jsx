import React from 'react'
import Hero from '../HomePage/Herosection'
import VisionMission from './VisionMission'
import ServicesSolutions from './ServicesSolutions'
import AboutUs from './AboutUs'
import WhyChooseUs from './WhyChooseUs'
import ClientTestimonial from './ClientTestimonial'
import GetInTouch from './GetInTouch'
const index = () => {
  return (
    <div>
        <Hero />
        <VisionMission />
        <ServicesSolutions />
        <AboutUs />
        <WhyChooseUs />
        <ClientTestimonial />
        <GetInTouch />
    </div>
  )
}

export default index
