import React from "react";
import { useParams } from "react-router-dom";
import { useSingleUser } from "../hooks/useSingleUser";

const SingleUserPage = () => {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);

  const { data, isLoading, error } = useSingleUser(userId);

  if (isLoading) return <p className="text-center">Loading user...</p>;
  if (error) return <p className="text-center text-red-500">Error loading user</p>;

  return (
    <div className="max-w-md mx-auto p-4 border rounded shadow bg-white">
      <h2 className="text-xl font-bold mb-2">
        {data.firstName} {data.lastName}
      </h2>
      <p>Email: {data.email}</p>
      <p>Age: {data.age}</p>
    </div>
  );
};

export default SingleUserPage;
