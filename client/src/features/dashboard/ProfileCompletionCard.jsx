
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getMyProfile } from "../profile/profileApi";
import RadialProgress from "../../components/RadialProgress";

const FIELDS_TO_CHECK = [
  "bio",
  "college",
  "year",
  "skills",
  "github",
  "linkedin",
];

function calculateCompletion(profile) {
  if (!profile) return 0;
  const filled = FIELDS_TO_CHECK.filter((field) => {
    const value = profile[field];
    return Array.isArray(value) ? value.length > 0 : Boolean(value);
  });
  return Math.round((filled.length / FIELDS_TO_CHECK.length) * 100);
}

function ProfileCompletionCard() {
  const { data: profile, isError } = useQuery({
    queryKey: ["myProfile"],
    queryFn: getMyProfile,
    retry: false,
  });

  if (isError) {
    return (
      <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4 flex justify-between items-center">
        <p className="text-sm text-brand-800 font-medium">
          Complete your profile to unlock recommendations and team matching.
        </p>
        <Link
          to="/profile/setup"
          className="text-brand-600 text-sm font-semibold whitespace-nowrap ml-4"
        >
          Set up now →
        </Link>
      </div>
    );
  }

  const completion = calculateCompletion(profile);
  if (completion === 100) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
      <RadialProgress percentage={completion} size={48} strokeWidth={4.5} />
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">Profile completion</p>
        <Link
          to="/profile/setup"
          className="text-brand-600 text-xs font-medium"
        >
          Finish your profile →
        </Link>
      </div>
    </div>
  );
}

export default ProfileCompletionCard;