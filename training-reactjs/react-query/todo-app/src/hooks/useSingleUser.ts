
import { useQuery } from "@tanstack/react-query";
import { fetchUserById } from "../api/singleUser";

export const useSingleUser = (id: number) => {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => fetchUserById(id),
    staleTime: 10_000, 
    enabled: !!id,
  });
};
