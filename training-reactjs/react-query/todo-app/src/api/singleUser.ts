import axios from "axios";

const API_URL = process.env.REACT_APP_USERS_API_URL

export const fetchUserById = async (id: number) => {
  const response = await axios.get(`${API_URL}/users/${id}`);
  return response.data;
};
