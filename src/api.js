import axios from "axios";

const API_BASE = "https://jsonplaceholder.typicode.com";


export const fetchUsers = () => axios.get(`${API_BASE}/users`);
export const createUser = (user) => axios.post(`${API_BASE}/users`, user);
export const updateUser = (id, user) => axios.put(`${API_BASE}/users/${id}`, user);
export const deleteUser = (id) => axios.delete(`${API_BASE}/users/${id}`);
