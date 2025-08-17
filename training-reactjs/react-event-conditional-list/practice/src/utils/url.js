import { API_URL } from "../constants/api";

export const Url = (path, queryParams = {}) => {
  const url = new URL(`${API_URL}${path}`);
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });
  return url.toString();
};