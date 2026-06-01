import React from 'react';

import {
    login,
    signUp,
    saveTokenInLocalStorage,
    runLogoutTimer,
} from '../../services/AuthService';

export const LOGOUT_ACTION = '[Logout action] logout action';
export const LOGIN_CONFIRMED_ACTION = '[login action] confirmed login';

export function Logout(navigate) {
    localStorage.removeItem('userDetails');
    localStorage.removeItem('token');
    navigate('/login');
    return {
        type: LOGOUT_ACTION,
    };
}

export function signupAction(email, password, navigate) {
    return (dispatch) => {
        signUp(email, password)
        .then((response) => {
            saveTokenInLocalStorage(response.data);
            runLogoutTimer(
                dispatch,
                response.data.expiresIn * 1000,
                navigate
            );
            dispatch(loginConfirmedAction(response.data));
            navigate('/dashboard');
        })
        .catch((error) => {
            console.error(error);
        });
    };
}

export function loginConfirmedAction(data) {
    return {
        type: LOGIN_CONFIRMED_ACTION,
        payload: data,
    };
}

// loading
export const loadingToggleAction = (status) => ({
    type: "LOADING",
    payload: status,
});

// login
export const loginAction = (username, password, navigate) => {
    return async (dispatch) => {
        try {
            dispatch(loadingToggleAction(true));

            const res = await login(username, password);
            console.log(res);
            // 🔥 حفظ التوكن
            localStorage.setItem("token", res.data.access);
            
            const adaptedData = {
                idToken: res.data.access || res.data.token || "django-valid-token",
                expiresIn: 3600,
                localId: username,
                email: username
            };
            saveTokenInLocalStorage(adaptedData);
            runLogoutTimer(dispatch, adaptedData.expiresIn * 1000, navigate);

            dispatch({
                type: "LOGIN_SUCCESS",
                payload: adaptedData,
            });

            // 🔥 تحويل بعد تسجيل الدخول
            navigate("/dashboard");

        } catch (error) {
            dispatch({
                type: "LOGIN_ERROR",
                payload:
                    error.response?.data?.message ||
                    error.response?.data?.detail ||
                    "Login failed",
            });
        } finally {
            dispatch(loadingToggleAction(false));
        }
    };
};
