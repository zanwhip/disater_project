import axios from "axios";
import { Post } from "../types/types";
import { Comment } from "../types/types";

const API_URL =  process.env.REACT_APP_USERS_API_URL;


export const fetchPosts = async (): Promise<Post[]> => {
  const res = await axios.get(`${API_URL}/posts?limit=30&select=title,reactions,userId`);
  return res.data.posts;
};

export const fetchCommentsByPostId = async (postId: number): Promise<Comment[]> => {
  const res = await axios.get(`${API_URL}/comments/post/${postId}`);
  return res.data.comments;
};
