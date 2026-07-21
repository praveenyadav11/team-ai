import { Link } from "react-router-dom";

function EventCard({ event }) {
  const daysLeft = Math.ceil((new Date(event.registrationDeadline) - new Date()) / 86400000);

  return (
    <div className="group glass rounded-[24px] shadow-lg p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5">
      <div className="flex justify-between items-start mb-4">
        <span className="bg-gradient-to-r from-[#6366F1]/10 to-[#8B5CF6]/10 text-[#6366F1] text-xs font-semibold px-3 py-1.5 rounded-full">
          {event.category}
        </span>
        {event.matchScore != null && (
          <span className="text-xs font-bold bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
            {Math.round(event.matchScore * 100)}% match
          </span>
        )}
      </div>

      <h3 className="font-semibold text-gray-900 mb-1.5 group-hover:text-[#6366F1] transition-colors">{event.title}</h3>
      <p className="text-sm text-gray-500 line-clamp-2 mb-4">{event.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {event.tags?.map((tag) => (
          <span key={tag} className="bg-white/70 text-gray-500 text-xs px-2.5 py-1 rounded-full border border-gray-100">{tag}</span>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100/70">
        <span className={`text-xs font-medium ${daysLeft <= 3 ? "text-rose-500" : "text-gray-400"}`}>
          {daysLeft > 0 ? `${daysLeft}d left` : "Closed"}
        </span>
        <a href={event.applyLink} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#6366F1] hover:text-[#8B5CF6] transition-colors">
          Apply →
        </a>
      </div>
    </div>
  );
}



export default EventCard;