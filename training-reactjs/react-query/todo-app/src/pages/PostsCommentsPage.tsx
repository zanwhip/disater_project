import React from "react";
import { usePostsAndComments } from "../hooks/usePostsAndComments";
import { Post } from "../types/types";
import { Comment } from "../types/types";

const PostsCommentsPage: React.FC = () => {
  const { posts, commentsMap, isLoading, error } = usePostsAndComments();

  if (isLoading)
    return <p className="text-center text-lg text-blue-500">Loading posts & comments...</p>;
  if (error)
    return <p className="text-center text-red-500 font-semibold">Error loading data</p>;

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-600">
        📚 Posts & 💬 Comments
      </h2>
      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
        <table className="min-w-full border-collapse">
          <thead className="bg-indigo-100">
            <tr>
              <th className="border border-gray-300 px-4 py-3 text-left text-lg font-semibold text-gray-700 w-1/2">
                Post
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left text-lg font-semibold text-gray-700 w-1/2">
                Comments
              </th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post: Post, index: number) => {
              const comments: Comment[] = commentsMap[index] || [];
              return (
                <tr
                  key={post.id}
                  className="align-top hover:bg-indigo-50 transition-colors duration-200"
                >
                  <td className="border border-gray-200 px-4 py-4">
                    <p className="text-lg font-semibold text-gray-800">{post.title}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-sm text-gray-600">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                        👍 {post.reactions.likes}
                      </span>
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                        👎 {post.reactions.dislikes}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                        From User : {post.userId}
                      </span>
                    </div>
                  </td>

                  <td className="border border-gray-200 px-4 py-4">
                    {comments.length > 0 ? (
                      <ul className="space-y-2">
                        {comments.map((c) => (
                          <li
                            key={c.id}
                            className="p-2 bg-gray-50 border border-gray-200 rounded-md shadow-sm"
                          >
                            <span className="font-semibold text-indigo-600">{c.user.username}:</span>{" "}
                            <span className="text-gray-700">{c.body}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-400 italic">No comments</p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PostsCommentsPage;
