import axiosInstance from "../../api/axiosInstance";

export const createProfile = async (data) => {
  const res = await axiosInstance.post("/profile", data);
  return res.data;
};

export const getMyProfile = async () => {
  const res = await axiosInstance.get("/profile/me");
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await axiosInstance.put("/profile", data);
  return res.data;
};