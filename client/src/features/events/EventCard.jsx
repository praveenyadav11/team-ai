import { Link } from "react-router-dom";

function EventCard({ event }) {
  const daysLeft = Math.ceil(
    (new Date(event.registrationDeadline) - new Date()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
          {event.category}
        </span>
        <span className="text-xs text-gray-500">{event.mode}</span>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-1">{event.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2 mb-3">{event.description}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {event.tags?.map((tag) => (
          <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
        <span>Event: {new Date(event.eventDate).toLocaleDateString()}</span>
        <span className={daysLeft <= 3 ? "text-red-500 font-medium" : ""}>
          {daysLeft > 0 ? `${daysLeft} days left to register` : "Registration closed"}
        </span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-400">Posted by {event.postedBy?.name}</span>
        
          <a href={event.applyLink}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 text-sm font-medium"
        >
          Apply →
        </a>
      </div>
    </div>
  );
}

export default EventCard;