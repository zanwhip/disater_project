import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { UsersResponse } from "../types/types";

const API_URL = process.env.REACT_APP_USERS_API_URL

const fetchUsers = async ({
  pageParam = 0,
}: {
  pageParam?: number;
}): Promise<UsersResponse> => {
  const limit = 10;
  const response = await axios.get<UsersResponse>(
    `${API_URL}/users?limit=${limit}&skip=${pageParam}`
  );
  return response.data;
};

export const useInfiniteUsers = () =>
  useInfiniteQuery<UsersResponse, Error>({
    queryKey: ["users"],
    queryFn: ({ pageParam = 0 }) =>
      fetchUsers({ pageParam: pageParam as number }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });
