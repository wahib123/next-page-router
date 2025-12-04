import { useRouter } from "next/router";

import EventSummary from "../../components/event-summary";
import { getEventById } from "../../dummy-data";
import EventLogistics from "../../components/event-logistics";
import EventContent from "../../components/event-content";

function EventDetailPage() {

  const router = useRouter();
  const { id } = router.query;

  const event = getEventById(id);

  if (!event) {
    return <p>No event found!</p>;
  }

  return <>
    <EventSummary title={event.title} />
    <EventLogistics date={event?.date} address={event?.location}  image={event?.image} imageAlt={event?.title}/>
    <EventContent>
      <p>{event.description}</p>
    </EventContent>
  </>;
}
export default EventDetailPage;