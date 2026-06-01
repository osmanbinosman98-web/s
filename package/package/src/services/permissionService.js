import API from "./api";

export const getPermissions = () => {
    return API.get("/auth/permissions/");
};
export const addPermission = (data) => {
    return API.post("/auth/permissions/", data);
};
export const updatePermission = (id, data) => {
    return API.put(`/auth/permissions/${id}/`, data);
};
export const deletePermission = (id) => {
    return API.delete(`/auth/permissions/${id}/`);
};
