import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getEvents } from "./eventApi";
import EventCard from "./EventCard";
import EventFilterBar from "./EventFilterBar";
import GradientButton from "../../components/GradientButton";

function EventsListPage() {
  // filters starts as an empty object, never undefined, so EventFilterBar
  // always receives a real object to read .search / .category / etc. from
  const [filters, setFilters] = useState({});

  const {
    data: events,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["events", filters],
    queryFn: () => getEvents(filters),
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Opportunity Hub
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Find your next hackathon, contest, or workshop
          </p>
        </div>
        <GradientButton to="/events/new">+ Post an opportunity</GradientButton>
      </div>

      <EventFilterBar filters={filters} setFilters={setFilters} />

      {isLoading && <p className="text-gray-400 text-sm">Loading events...</p>}
      {isError && (
        <p className="text-rose-500 text-sm">Failed to load events.</p>
      )}
      {events?.length === 0 && (
        <div className="glass rounded-[24px] p-10 text-center">
          <p className="text-gray-400 text-sm">No events match your filters.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {events?.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
}

export default EventsListPage;
