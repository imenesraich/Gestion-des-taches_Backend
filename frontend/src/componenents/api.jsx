import axios from "axios";
import { authContext } from "../pages/context_provider";
import { useContext } from "react";

// const api = axios.create({
//   baseURL: "http://127.0.0.1:9982/api/",
// });
//  const {authToken}= useContext(authContext); 
// api.interceptors.request.use((config) => {
//  //const token = localStorage.getItem("authToken"); // get latest token
//   console.log("token in api=", authToken);
//   if (authToken) config.headers.Authorization = `Token ${authToken}`;
//   return config;
// });

export const useApi =()=> {
  
  const {authToken}=useContext(authContext)
  const api = axios.create({ baseURL: "http://127.0.0.1:9982/api/" });
  api.interceptors.request.use((config) => {
    console.log("token in api 2=", authToken);
    if (authToken) config.headers.Authorization = `Token ${authToken}`;
    return config;
  });
    return api;
}
export default useApi;