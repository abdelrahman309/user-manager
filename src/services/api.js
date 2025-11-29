import axios from "axios";
const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});
export const getUsers = () => API.get("/users");
export const getUserById = (id) => API.get(`/users/${id}`);
export const addUser = (data) => API.post("/users", data);
