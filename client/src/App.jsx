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

const queryClient = new QueryClient();

function ProtectedRoute({ children }) {
  const { user, loading } = useAuthContext();
  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
}

function DashboardPlaceholder() {
  const { user } = useAuthContext();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
      <h1 className="text-2xl font-bold text-gray-900">
        Welcome, {user?.name} 👋 (role: {user?.role})
      </h1>
      <a href="/profile" className="text-blue-600 font-medium">
        View my profile →
      </a>
      <a href="/events" className="text-blue-600 font-medium">
        Browse opportunities →
      </a>
      <a href="/teams" className="text-blue-600 font-medium">
        Find a team →
      </a>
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
                  <DashboardPlaceholder />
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
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
