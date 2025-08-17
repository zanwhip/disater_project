
import React, { useEffect, useRef } from "react";
import { useInfiniteUsers } from "../hooks/useUsers";
import { User } from "../types/types";
import { useQueryClient } from "@tanstack/react-query";
import { fetchUserById } from "../api/singleUser";
import { Link } from "react-router-dom";

const UsersPage = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } =
    useInfiniteUsers();
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();

  const prefetchSingleUser = (id: number) => {
    queryClient.prefetchQuery({
      queryKey: ["user", id],
      queryFn: () => fetchUserById(id),
      staleTime: 10_000,
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (status === "pending") return <p className="text-center">Loading...</p>;
  if (status === "error") return <p className="text-center">Error loading users</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <ul className="space-y-2">
        {data?.pages.map((page, i) => (
          <React.Fragment key={i}>
            {page.users.map((user: User) => (
              <li
                key={user.id}
                className="border p-3 rounded shadow-sm bg-white hover:shadow-md transition flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-gray-600 text-sm">{user.email}</p>
                </div>
                <Link
                  to={`/users/${user.id}`}
                  onMouseEnter={() => prefetchSingleUser(user.id)} // Prefetch khi hover
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-400"
                >
                  View
                </Link>
              </li>
            ))}
          </React.Fragment>
        ))}
      </ul>
      <div ref={loaderRef} className="text-center py-4">
        {isFetchingNextPage ? (
          <span className="text-blue-500 font-medium">Loading more...</span>
        ) : !hasNextPage ? (
          <span className="text-gray-400">No more users</span>
        ) : null}
      </div>
    </div>
  );
};

export default UsersPage;
