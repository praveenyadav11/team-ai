import axiosInstance from "../../api/axiosInstance";

export const createTeam = async (data) => {
  const res = await axiosInstance.post("/teams", data);
  return res.data;
};

export const getTeams = async () => {
  const res = await axiosInstance.get("/teams");
  return res.data;
};

export const getTeamById = async (id) => {
  const res = await axiosInstance.get(`/teams/${id}`);
  return res.data;
};

export const requestToJoin = async (id) => {
  const res = await axiosInstance.post(`/teams/${id}/join`);
  return res.data;
};

export const approveRequest = async ({
  teamId,
  userId
}) => {
  const res = await axiosInstance.put(`/teams/${teamId}/requests/${userId}/approve`);
  return res.data;
};

export const rejectRequest = async ({
  teamId,
  userId
}) => {
  const res = await axiosInstance.put(`/teams/${teamId}/requests/${userId}/reject`);
  return res.data;
};

export const removeMember = async ({
  teamId,
  userId
}) => {
  const res = await axiosInstance.delete(`/teams/${teamId}/members/${userId}`);
  return res.data;
};

export const leaveTeam = async (id) => {
  const res = await axiosInstance.post(`/teams/${id}/leave`);
  return res.data;
};

export const deleteTeam = async (id) => {
  const res = await axiosInstance.delete(`/teams/${id}`);
  return res.data;
};

export const getTeamCompatibility = async (id) => {
  const res = await axiosInstance.get(`/teams/${id}/compatibility`);
  return res.data;
};
export const getMyTeams = async () => {
  const res = await axiosInstance.get("/teams/my");
  return res.data;
};