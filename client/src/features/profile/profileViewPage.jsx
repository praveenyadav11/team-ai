import { useQuery } from "@tanstack/react-query";
import { Link, Navigate } from "react-router-dom";
import { getMyProfile } from "./profileApi";
import GlassCard from "../../components/GlassCard";

function ProfileViewPage() {
  const {
    data: profile,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["myProfile"],
    queryFn: getMyProfile,
    retry: false,
  });

  if (isLoading) return <p className="text-gray-400 text-sm">Loading...</p>;
  if (isError) return <Navigate to="/profile/setup" />;

  return (
    <div className="max-w-xl mx-auto">
      <GlassCard hover={false} className="space-y-5">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {profile.user.name}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {profile.bio || "No bio yet"}
            </p>
          </div>
          <Link
            to="/profile/setup"
            className="text-sm font-semibold text-[#6366F1]"
          >
            Edit
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/60 rounded-xl px-4 py-3 border border-gray-100">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
              College
            </p>
            <p className="font-medium text-gray-900">{profile.college}</p>
          </div>
          <div className="bg-white/60 rounded-xl px-4 py-3 border border-gray-100">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
              Year
            </p>
            <p className="font-medium text-gray-900">{profile.year}</p>
          </div>
        </div>

        {profile.skills?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="bg-gradient-to-r from-[#6366F1]/10 to-[#8B5CF6]/10 text-[#6366F1] text-xs font-medium px-3 py-1.5 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-4 text-sm pt-2 border-t border-gray-100">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#6366F1] font-medium pt-3"
            >
              GitHub
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[#6366F1] font-medium pt-3"
            >
              LinkedIn
            </a>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export default ProfileViewPage;
