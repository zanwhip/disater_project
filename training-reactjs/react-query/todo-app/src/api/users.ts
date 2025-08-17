import axios from "axios";
import { UsersResponse } from "../types/types";

const USERS_API_URL = process.env.REACT_APP_USERS_API_URL;

export const fetchUsers = async (
  pageParam: number = 0
): Promise<UsersResponse> => {
  const limit = 10;
  const response = await axios.get<UsersResponse>(
    `${USERS_API_URL}/users?limit=${limit}&skip=${pageParam}`
  );
  return response.data;
};

export const fetchUsersList30 = async (): Promise<UsersResponse> => {
  const res = await axios.get(`${USERS_API_URL}/users?limit=30`);
  return res.data;
};