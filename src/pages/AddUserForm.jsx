import React, { useState } from "react";
import { addUser } from "../services/api";
import { toast } from "react-toastify";
export default function AddUserForm({ dispatch }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !name) {
      toast.error("please fill all fields");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
    };
    try {
      const res = await addUser(newUser);
      console.log("SERVER_ERESPONSE:", res.data);

      dispatch({ type: "ADD_USER", payload: newUser });

      dispatch({ type: "SET_SUCCESS", payload: " success added" });
      toast.success("User added successfully! 🎉  ");
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: "Failed to add user" });
    }

    setName("");
    setEmail("");
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="inser your name .."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          value={email}
          placeholder="your email..."
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">submit</button>
      </form>
    </div>
  );
}
