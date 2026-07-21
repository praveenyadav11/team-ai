import axiosInstance from "../../api/axiosInstance";

export const createEvent = async (data) => {
  const res = await axiosInstance.post("/events", data);
  return res.data;
};

export const getEvents = async (filters) => {
  const res = await axiosInstance.get("/events", {
    params: filters
  });
  return res.data;
};

export const getEventById = async (id) => {
  const res = await axiosInstance.get(`/events/${id}`);
  return res.data;
};

export const deleteEvent = async (id) => {
  const res = await axiosInstance.delete(`/events/${id}`);
  return res.data;
};
export const getMyEvents = async () => {
  const res = await axiosInstance.get("/events/my");
  return res.data;
};