import api from "../api/api";

export const registerUser = async (userData) => {

  const response = await api.post(
    "/api/auth/register",
    userData
  );

  return response.data;
};

export const loginUser = async (loginData) => {

  const response = await api.post(
    "/api/auth/login",
    loginData
  );

  return response.data;
};

export const getProfile = async () => {

    const response =
        await api.get(
            "/api/users/profile"
        );

    return response.data;
};

export const uploadProfileImage =
    async (file) => {

    const formData = new FormData();

    formData.append(
        "file",
        file
    );

    const response =
        await api.post(
            "/api/users/profile-image",
            formData
        );

    return response.data;
};