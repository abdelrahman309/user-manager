import React, { useEffect, useReducer } from "react";
import { useParams, Link } from "react-router-dom";
import { getUserById } from "../services/api";

const initialState = {
  user: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    default:
      return state;
  }
}

export default function UserDetails() {
  const { id } = useParams();
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    getUserById(id)
      .then((res) => {
        dispatch({ type: "SET_USER", payload: res.data });
      })
      .catch((err) => console.log(err.message));
  }, [id]);

  if (!state.user) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>User Details</h1>

      <p>
        <strong>Name:</strong> {state.user.name}
      </p>
      <p>
        <strong>Email:</strong> {state.user.email}
      </p>
      <p>
        <strong>Phone:</strong> {state.user.phone}
      </p>
      <p>
        <strong>Website:</strong> {state.user.website}
      </p>

      <br />
      <Link to="/">Back</Link>
    </div>
  );
}
