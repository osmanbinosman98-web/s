import { LOGIN_CONFIRMED_ACTION, LOGOUT_ACTION } from '../actions/AuthActions';

const initialState = {
  user: null,
  errorMessage: "",
  successMessage: "",
  showLoading: false,
};

export default function AuthReducer(state = initialState, action) {
  switch (action.type) {
    case "LOADING":
      return {
        ...state,
        showLoading: action.payload,
      };

    case "LOGIN_SUCCESS":
    case LOGIN_CONFIRMED_ACTION:
      return {
        ...state,
        user: action.payload,
        errorMessage: "",
        successMessage: "Login successful",
      };

    case "LOGIN_ERROR":
      return {
        ...state,
        errorMessage: action.payload,
        successMessage: "",
      };

    case LOGOUT_ACTION:
      return {
        ...state,
        user: null,
        errorMessage: "",
        successMessage: "",
      };

    default:
      return state;
  }
}