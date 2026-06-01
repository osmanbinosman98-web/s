import API from "./api";

export const getRoles = () => {
    return API.get("/auth/roles/");
};
export const addRole = (data) => {
    return API.post("/auth/roles/", data);
};
export const updateRole = (id, data) => {
    return API.put(`/auth/roles/${id}/`, data);
};
export const deleteRole = (id) => {
    return API.delete(`/auth/roles/${id}/`);
};
