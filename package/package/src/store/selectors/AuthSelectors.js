export const isAuthenticated = (state) => {
    if (state.auth && state.auth.auth && state.auth.auth.idToken) return true;
    if (state.auth && state.auth.user && state.auth.user.idToken) return true;
    return false;
};
