import API from "./api";

export const getUsers = () => API.get("/auth/users/");
export const createUser = (data) => API.post("/auth/users/", data);
export const updateUser = (id, data) => API.put(`/auth/users/${id}/`, data);
export const deleteUser = (id) => API.delete(`/auth/users/${id}/`);
export const getUser = (id) => API.get(`/auth/users/${id}/`);