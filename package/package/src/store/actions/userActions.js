import { getUsers, createUser, updateUser as updateUserService, deleteUser as deleteUserService } from '../../services/userService';

export const fetchUsers = () => {
    return async (dispatch) => {
        try {
            const res = await getUsers();
            const payload = res.data.results ? res.data.results : res.data;
            dispatch({ type: "FETCH_USERS_SUCCESS", payload });
        } catch (error) {
            console.error("Error fetching users", error);
        }
    };
};

export const addUser = (user) => {
    return async (dispatch) => {
        try {
            const res = await createUser(user);
            dispatch({ type: "ADD_USER_SUCCESS", payload: res.data });
        } catch (error) {
            console.error("Error creating user", error);
        }
    };
};

export const deleteUser = (id) => {
    return async (dispatch) => {
        try {
            await deleteUserService(id);
            dispatch({ type: "DELETE_USER_SUCCESS", payload: id });
        } catch (error) {
            console.error("Error deleting user", error);
        }
    };
};
export const updateUser = (id, data) => async (dispatch) => {
    try {
        await updateUserService(id, data);
        dispatch(fetchUsers());
    } catch (error) {
        console.error("Error updating user", error);
    }
};