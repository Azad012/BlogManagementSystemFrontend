import axios from "axios";

const API = "http://localhost:8080/api";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});



export const getUserProfile = (authName) =>{

  if (!authName) throw new Error("postId is required");
  return axios.get(`${API}/profile/${authName}`,authHeader());

}
export const getProfile = () =>

  //if (!authName) throw new Error("postId is required");
  axios.get(`${API}/me`,authHeader());


  
