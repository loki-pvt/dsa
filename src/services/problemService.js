import api from "../api/api";

export const getMyProblems = async () => {

  const response =
        await api.get(
          "/api/problems/my"
        );

  return response.data;
};

export const addProblem =
      async (problemData) => {

  const response =
        await api.post(
          "/api/problems",
          problemData
        );

  return response.data;
};

export const getProblemDetails =
      async (id) => {

  const response =
        await api.get(
          `/api/problems/${id}`
        );

  return response.data;
};

export const updateProblem =
  async (id, problemData) => {
    const response =
        await api.put(
            `/api/problems/${id}`,
            problemData
        );

    return response.data;
};

export const deleteProblem =
    async (id) => {

    const response =
        await api.delete(
            `/api/problems/${id}`
        );

    return response.data;
};

export const searchProblems =
    async (keyword) => {

    const response =
        await api.get(
            `/api/problems/search?keyword=${keyword}`
        );

    return response.data;
};

export const getProblemsByDifficulty =
    async (difficulty) => {

    const response =
        await api.get(
            `/api/problems/difficulty/${difficulty}`
        );

    return response.data;
};

export const getProblemsByTopic =
    async (topic) => {

    const response =
        await api.get(
            `/api/problems/topic/${topic}`
        );

    return response.data;
};

export const getSortedProblems =
    async (
        page = 0,
        size = 10,
        sortBy = "title",
        direction = "asc"
    ) => {

    const response =
        await api.get(
            `/api/problems?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`
        );

    return response.data;
};

export const getProblemsWithPagination =
    async (page, size) => {

    const response =
        await api.get(
            `/api/problems?page=${page}&size=${size}`
        );

    return response.data;
};