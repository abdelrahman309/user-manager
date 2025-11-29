import React, { useEffect, useReducer } from "react";
import { getUsers } from "../services/api";
import { reducer, intialState } from "../reducer/userReducer.js";
import { Link } from "react-router-dom";
import AddUserForm from "./AddUserForm.jsx";

export default function Home() {
  const [state, dispatch] = useReducer(reducer, intialState);
  useEffect(() => {
    getUsers()
      .then((res) => {
        dispatch({ type: "GET_USERS", payload: res.data });
      })
      .catch((err) => {
        dispatch({ type: "SET_ERROR", payload: err.message });
      });
  }, []);
  useEffect(() => {
    if (state.message) {
      setTimeout(() => {
        dispatch({ type: "SET_SUCCESS", payload: null });
      }, 2000);
    }
  }, [state.message]);

  const filteredSearch =
    state.searchTerm.trim() === ""
      ? []
      : state.users.filter((e) =>
          e.name.toLowerCase().includes(state.searchTerm.toLowerCase())
        );

  return (
    <div>
      <h1>Users List</h1>
      <input
        type="text"
        value={state.searchTerm}
        onChange={(e) =>
          dispatch({ type: "SET_SEARCH", payload: e.target.value })
        }
        style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
      />
      <AddUserForm dispatch={dispatch} />
      {state.message && <p style={{ color: "green" }}>{state.message}</p>}
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}

      <ul>
        {filteredSearch.length > 0 ? (
          filteredSearch.map((user) => (
            <li key={user.id}>
              <Link to={`/users/${user.id}`}>{user.name}</Link>
            </li>
          ))
        ) : (
          <li>No users found</li>
        )}
      </ul>
    </div>
  );
}
