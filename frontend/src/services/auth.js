// src/services/auth.js
// export async function login(username, password) {
//   const res = await fetch("http://127.0.0.1:9982/api/login/", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username, password }),method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username, password }),
//   });

//   if (!res.ok) {
//     throw new Error("Login failed");
//   }

//   return res.json(); 
// }
// export async function register(username,email,password) {
//   return fetch("http://127.0.0.1:9982/api/register/",{
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username, email,password}),
//   });
 
// }
import axios from "axios";
export async function login(username,password) 
{
  try {
    const responce= await axios.post("http://127.0.0.1:9982/api/login/",
      {username,password});
    return responce.data; 
  }
  catch(error){
     console.error("Registration error:", error.response?.data || error.message);
    return error; 
  }
  
}


export async function register(username, email, password) {
  try {
    const response = await axios.post("http://127.0.0.1:9982/api/register/", {
      username,
      email,
      password,
    });
    return response.data; // axios puts the parsed JSON here
  } catch (error) {
    console.error("Registration error:", error.response?.data || error.message);
    throw error;
  }
}