import React from "react";
export const intialState = {
  users: [],
  loading: true,
  error: null,
  message: null,
  searchTerm: "",
};
export function reducer(state, action) {
  switch (action.type) {
    case "GET_USERS":
      return {
        ...state,
        users: action.payload,
        loading: false,
      };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "ADD_USER":
      return { ...state, users: [...state.users, action.payload] };
    case "SET_SEARCH":
      return { ...state, searchTerm: action.payload };
    case "SET_SUCCESS":
      return { ...state, message: action.payload };
    default:
      return state;
  }
}
