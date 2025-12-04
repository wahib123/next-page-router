import { useRouter } from "next/router";
import { getFilteredEvents } from "../../dummy-data";
import EventList from "../../components/event-list";
import ResultsTitle from "../../components/results-title";
import ErrorAlert from "../../components/error-alert";
import Button from "../../components/button";

function EventFilterPage() {
  const router = useRouter();
  const { slug } = router.query;
  const selectedYear = slug ? +slug[0] : null;
  const selectedMonth = slug ? +slug[1] : null;

  const filteredEvents = getFilteredEvents({
    year: selectedYear,
    month: selectedMonth,
  });

  if(!filteredEvents || filteredEvents.length ===0){
    return <>
    <ErrorAlert>No events found for the chosen filter!</ErrorAlert>
    <div className="center">
      <Button link='/events'>Show all events</Button>
    </div>
    </> 
  }
  return <>
  <ResultsTitle date={new Date(selectedYear, selectedMonth -1)}/>
    <EventList items={filteredEvents} />
  </>;
}
export default EventFilterPage;