import api from "./api";

// Get all posts
export const getAllPosts = async () => {
  const res = await api.get("/posts");
  return res.data;
};

// Get post details
export const getPostById = async (postId) => {
  if (!postId) throw new Error("postId is required");
  return api.get(`/posts/${postId}`);
};
// Create new post
export const createPost = async (postData) => {
  const res = await api.post("/posts", postData);
  return res.data;
};

// Update post
export const updatePost = async (postId, postData) => {
  const res = await api.put(`/posts/${postId}`, postData);
  return res.data;
};

// Delete post
export const deletePost = async (postId) => {
  const res = await api.delete(`/posts/${postId}`);
  return res.data;
};

export const likePost = async (postId) => {
  const res = await api.post(`/posts/${postId}/like`);
  return res.data; // { likeCount, liked }
};