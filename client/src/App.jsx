import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuthContext } from "./context/AuthContext";
import RegisterPage from "./features/auth/RegisterPage";
import LoginPage from "./features/auth/LoginPage";
import ProfileFormPage from "./features/profile/ProfileFormPage";
import ProfileViewPage from "./features/profile/ProfileViewPage";
import EventsListPage from "./features/events/EventsListPage";
import CreateEventPage from "./features/events/CreateEventPage";
import TeamsListPage from "./features/teams/TeamsListPage";
import CreateTeamPage from "./features/teams/CreateTeamPage";
import TeamDetailPage from "./features/teams/TeamDetailPage";
import ProfileCompletionCard from "./features/dashboard/ProfileCompletionCard";
import MyTeamsSection from "./features/dashboard/MyTeamsSection";
import MyEventsSection from "./features/dashboard/MyEventsSection";
import { useQuery } from "@tanstack/react-query";
import { getRecommendedEvents } from "./features/recommendations/recommendationApi";
import Layout from "./components/Layout";
import RadialProgress from "./components/RadialProgress";



const queryClient = new QueryClient();


// function ProtectedRoute({ children }) {
//   const { user, loading } = useAuthContext();
//   if (loading)
//     return <div className="p-8 text-center text-gray-500">Loading...</div>;
//   if (!user) return <Navigate to="/login" />;
//   return <Layout>{children}</Layout>;
// }
function ProtectedRoute({ children, title }) {
  const { user, loading } = useAuthContext();
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    );
  if (!user) return <Navigate to="/login" />;
  return <Layout title={title}>{children}</Layout>;
}

import GlassCard from "./components/GlassCard";
import StatCard from "./components/StatCard";
import ProfileCompletionRing from "./components/ProfileCompletionRing";
import GradientButton from "./components/GradientButton";
import { getMyProfile } from "./features/profile/profileApi";
import { getMyTeams } from "./features/teams/teamApi";
import { getMyEvents } from "./features/events/eventApi";

const FIELD_LABELS = {
  bio: "Bio",
  college: "College",
  year: "Year",
  skills: "Skills",
  github: "GitHub",
  linkedin: "LinkedIn",
};

function calculateCompletion(profile) {
  if (!profile) return 0;
  const fields = Object.keys(FIELD_LABELS);
  const filled = fields.filter((f) => {
    const value = profile[f];
    return Array.isArray(value) ? value.length > 0 : Boolean(value);
  });
  return Math.round((filled.length / fields.length) * 100);
}


function Dashboard() {
  const { user } = useAuthContext();

  const { data: profile } = useQuery({
    queryKey: ["myProfile"],
    queryFn: getMyProfile,
    retry: false,
  });
  const { data: recommended, isLoading: loadingRecs } = useQuery({
    queryKey: ["recommendedEvents"],
    queryFn: getRecommendedEvents,
  });
  const { data: myTeams } = useQuery({
    queryKey: ["myTeams"],
    queryFn: getMyTeams,
  });
  const { data: myEvents } = useQuery({
    queryKey: ["myEvents"],
    queryFn: getMyEvents,
  });

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Welcome back, {user?.name?.split(" ")[0]}
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Here's what's happening with your opportunities.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Recommended" value={recommended?.length || 0} />
        <StatCard label="My teams" value={myTeams?.length || 0} />
        <StatCard label="Posted events" value={myEvents?.length || 0} />
        <StatCard
          label="Profile"
          value={calculateCompletion(profile)}
          suffix="%"
        />
        {/* <StatCard label="Profile" value={profile ? 100 : 0} suffix="%" /> */}
      </div>

      <GlassCard hover={false} className="flex items-center gap-6 flex-wrap">
        <ProfileCompletionRing profile={profile} />
        <div className="flex-1 min-w-[180px]">
          <p className="font-semibold text-gray-900">Your profile</p>
          <p className="text-sm text-gray-500">
            A complete profile powers better AI matches.
          </p>
        </div>
        <GradientButton to="/profile/setup">Edit profile</GradientButton>
      </GlassCard>

      <div>
        <h3 className="font-semibold text-lg text-gray-900 mb-4">
          Recommended for you
        </h3>
        {loadingRecs && (
          <p className="text-gray-400 text-sm">Finding your best matches...</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recommended?.slice(0, 6).map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-lg text-gray-900">My teams</h3>
          <GradientButton to="/teams">Browse all</GradientButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myTeams?.map((team) => (
            <GlassCard
              key={team._id}
              className="flex justify-between items-center"
            >
              <div>
                <p className="font-medium text-gray-900">{team.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Led by {team.leader.name}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#6366F1]">
                {team.members.length}/{team.maxSize}
              </span>
            </GlassCard>
          ))}
          {myTeams?.length === 0 && (
            <p className="text-gray-400 text-sm">
              You haven't joined a team yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/setup"
              element={
                <ProtectedRoute>
                  <ProfileFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfileViewPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/login" />} />
            <Route
              path="/events"
              element={
                <ProtectedRoute>
                  <EventsListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events/new"
              element={
                <ProtectedRoute>
                  <CreateEventPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teams"
              element={
                <ProtectedRoute>
                  <TeamsListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teams/new"
              element={
                <ProtectedRoute>
                  <CreateTeamPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teams/:id"
              element={
                <ProtectedRoute>
                  <TeamDetailPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute title="Dashboard">
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events"
              element={
                <ProtectedRoute title="Opportunities">
                  <EventsListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teams"
              element={
                <ProtectedRoute title="Teams">
                  <TeamsListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute title="Profile">
                  <ProfileViewPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
