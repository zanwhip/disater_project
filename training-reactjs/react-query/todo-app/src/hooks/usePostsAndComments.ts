
import { useQuery, useQueries } from "@tanstack/react-query";
import { fetchPosts, fetchCommentsByPostId } from "../api/post";

export const usePostsAndComments = () => {
  const {
    data: posts,
    isLoading: postsLoading,
    error: postsError,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const commentsQueries = useQueries({
    queries:
      posts?.map((post) => ({
        queryKey: ["comments", post.id],
        queryFn: () => fetchCommentsByPostId(post.id),
        enabled: !!posts, 
      })) || [],
  });

  const isLoading = postsLoading || commentsQueries.some((q) => q.isLoading);
  const error = postsError || commentsQueries.find((q) => q.error)?.error;
  const commentsMap = commentsQueries.map((q) => q.data || []);

  return {
    posts: posts || [],
    commentsMap,
    isLoading,
    error,
  };
};
