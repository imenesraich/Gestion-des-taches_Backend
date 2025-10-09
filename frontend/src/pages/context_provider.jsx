import React, { createContext, useState } from "react";

export const authContext = createContext();
export const AuthProvider = ({ children }) => {
    const [authToken, setAuthToken] = useState(localStorage.getItem("authToken"));
    const saveAuthToken = (token) => {
        console.log("in contexte provider");
        localStorage.setItem("authToken", token);
        setAuthToken(token);
    };

    const logout = () => {
        console.log("logging out...");
        localStorage.removeItem("authToken");
        setAuthToken(null);
    };
    return (
        <authContext.Provider value={{ authToken, saveAuthToken, logout }}>
            {children}
        </authContext.Provider>
    )
};
