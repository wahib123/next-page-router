import React from 'react'
import {useRouter} from 'next/router'

import { getAllEvents } from '../../dummy-data'
import EventList from '../../components/event-list'
import EventsSearch from '../../components/event-search'

const Events = () => {

  const router = useRouter()

    const events = getAllEvents()
    const handleSearch = (selectedYear, selectedMonth) => {
      if(selectedYear && !selectedMonth){
        router.push(`/events/${selectedYear}`)
        return;
      }
        //search logic
      router.push(`/events/${selectedYear}/${selectedMonth}`)
    }
  return (
    <div>
      <EventsSearch onSearch={handleSearch}/>
        <EventList items={events} />
    </div>
  )
}

export default Events