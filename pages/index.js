import { getFeaturedEvents } from '../dummy-data';
import EventList from '../components/event-list';
import EventsSearch from '../components/event-search';

function HomePage() {
  const featuredEvents = getFeaturedEvents();

  return (
    <div>
      
      <EventList items={featuredEvents} />
    </div>
  );
}

export default HomePage;