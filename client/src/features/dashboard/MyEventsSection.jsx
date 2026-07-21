import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getMyEvents } from "../events/eventApi";

function MyEventsSection() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["myEvents"],
    queryFn: getMyEvents,
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-900">
          My Posted Events
        </h2>
        <Link to="/events/new" className="text-blue-600 text-sm font-medium">
          + Post new
        </Link>
      </div>

      {isLoading && <p className="text-gray-500 text-sm">Loading...</p>}
      {events?.length === 0 && (
        <p className="text-gray-500 text-sm">
          You haven't posted any events yet.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {events?.map((event) => (
          <Link
            key={event._id}
            to={`/events`}
            className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-900">{event.title}</h3>
              <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                {event.category}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {new Date(event.eventDate).toLocaleDateString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MyEventsSection;
