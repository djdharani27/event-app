import Eventcart from '@/components/Eventcart'
import Explorebtn from '@/components/Explorebtn'

import React from 'react'

import { events } from '@/lib/constants'


const page = () => {
  return (
    <main>
      <h1 className='text-center '>welcome on Board</h1>
    <p className='text-center mt-5'>Hackathons,meetups and conferences</p>


    <Explorebtn />

    <div className="mt-20 space-y-7">
      <h3>Feature Events</h3>
      <ul className='events'>
        {events.map((event)=>(
          <li key={event.title}><Eventcart {...event} /></li>
        ))}
      </ul>
    </div>
    </main>
  )
}

export default page
