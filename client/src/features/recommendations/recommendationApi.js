import axiosInstance from "../../api/axiosInstance";

export const getRecommendedEvents = async () => {
  const res = await axiosInstance.get("/recommendations/events");
  return res.data;
};