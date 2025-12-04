import React from 'react'
import Link from 'next/link'

import classes from './event-item.module.css'
import Button from './button'
import DateIcon from '../icons/date-icon'
import AddressIcon from '../icons/address-icon'
import ArrowRightIcon from '../icons/arrow-right-icon'

const getFormattedDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

const getFormattedAddress = (address) => {
  return address.replace(', ', '\n');
}

const EventItem = ({event}) => {
  return (
    <li key={event.id} className={classes.item}>
        <img src={'/' + event.image} alt={event.title} />
        <div className={classes.content}>
            <div className={classes.summary}>
                <h2>{event?.title}</h2>
                <div className={classes.date}>
                    <DateIcon />
                    <time>{getFormattedDate(event?.date)}</time>
                </div>
                <div className={classes.address}>
                    <AddressIcon />
                    <address>{getFormattedAddress(event?.location)}</address>
                </div>
            </div>
            <div className={classes.actions}>
                <Button link={`/events/${event.id}`}>
                    <span>Explore Event</span>
                    <span className={classes.icon}>
                        <ArrowRightIcon />
                    </span>
                </Button>
            </div>
        </div>
      </li>
  )
}

export default EventItem