import api from "../api/api";

export const getDashboardStats =
  async () => {

    const response =
      await api.get("/api/dashboard");

    return response.data;
  };