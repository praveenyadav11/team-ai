import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getEvents } from "./eventApi";
import EventCard from "./EventCard";
import EventFilterBar from "./EventFilterBar";

function EventsListPage() {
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
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Opportunity Hub</h1>
          <Link
            to="/events/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            + Post an opportunity
          </Link>
        </div>

        <EventFilterBar filters={filters} setFilters={setFilters} />

        {isLoading && <p className="text-gray-500">Loading events...</p>}
        {isError && <p className="text-red-500">Failed to load events.</p>}

        {events?.length === 0 && (
          <p className="text-gray-500">No events match your filters.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events?.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default EventsListPage;
