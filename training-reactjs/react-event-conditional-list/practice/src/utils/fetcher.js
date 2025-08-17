import { toast } from "react-toastify";

export const fetcher = async (url, options = {}) => {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    toast.error(`${ERROR_MESSAGES.FETCH_ERROR}: ${err?.message || "Unknown error"}`);
    throw err;
  }
};