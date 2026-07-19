import { useQuery } from "@tanstack/react-query";
import { Link, Navigate } from "react-router-dom";
import { getMyProfile } from "./profileApi";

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

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;

  // No profile yet — send to the creation form
  if (isError) return <Navigate to="/profile/setup" />;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm p-8 space-y-4">
        <div className="flex justify-between items-start">
          <h1 className="text-2xl font-bold text-gray-900">
            {profile.user.name}
          </h1>
          <Link
            to="/profile/setup"
            className="text-blue-600 text-sm font-medium"
          >
            Edit
          </Link>
        </div>
        <p className="text-gray-600">{profile.bio || "No bio yet"}</p>

        <div className="text-sm text-gray-700 space-y-1">
          <p>
            <span className="font-medium">College:</span> {profile.college}
          </p>
          <p>
            <span className="font-medium">Year:</span> {profile.year}
          </p>
        </div>

        {profile.skills?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-4 text-sm">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600"
            >
              GitHub
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileViewPage;
