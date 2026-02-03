import axios from "axios";

const API = "http://localhost:8080/api";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const addComment = (postId, data) =>
  axios.post(`${API}/posts/${postId}/comments`, data, authHeader());

export const getCommentsByPost = (postId) =>
  axios.get(`${API}/posts/${postId}/comments`,authHeader());

export const deleteComment = (id) =>
  axios.delete(`${API}/comments/${id}`, authHeader());

export const updateComment = (id, data) =>
  axios.put(`${API}/comments/${id}`, data, authHeader());




// import api from "./api";



// export const getCommentsByPost = async (postId) =>{
//     if (!postId) throw new Error("postId is required");
//     return api.get(`/posts/${postId}/comments`);
// }
  

// export const addComment = async (postId, content) =>{
//     console.log(postId, content);
//     if (!postId) throw new Error("postId is required");
//     if (!content) throw new Error("postId is required");
    
//    return api.post(`/posts/{postId}/comments`, content);
    
// }
  

// export const updateComment = (commentId, content) =>{
//      if (!postId) throw new Error("postId is required");

//     return api.put(`/comments/${commentId}`,  content );


// }
  
// export const deleteComment = (commentId) =>
//   api.delete(`/comments/${commentId}`);
