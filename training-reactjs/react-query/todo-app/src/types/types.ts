export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export interface Post {
  id: number;
  title: string;
  reactions: {
    likes: number;
    dislikes: number;
  };
  userId: number;
}


export interface Comment {
  id: number;
  body: string;
  postId: number;
  user: {
    id: number;
    username: string;
  };
}