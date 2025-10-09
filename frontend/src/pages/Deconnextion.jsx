import React, { useState, useContext } from "react";
import { authContext } from "./context_provider";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Deconnection({setShowLogoutModal }) {
  const { authToken, logout } = useContext(authContext);
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    try {
      await axios.post("http://127.0.0.1:9982/api/logout/", {}, {
        headers: { Authorization: `Token ${authToken}` }
      });
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      logout();
      setShowLogoutModal(false);
      navigate("/");
    }
  };

  return (
    <>
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3 style={{color: "black" }}>Voulez-vous vous déconnecter ?</h3>
            <div style={{ marginTop: "20px" }}>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Déconnexion
              </button>
              <button onClick={() => {setShowLogoutModal(false)}} style={styles.cancelBtn} >
                Annuler
              </button>
            </div>
          </div>
        </div>
      
    </>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    textAlign: "center",
    width: "300px",
  },
  logoutBtn: {
    padding: "10px 20px",
    marginRight: "10px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop:"15px",
    height:"40px",
    fontweight:"700",
  
  },
  cancelBtn: {
    padding: "10px 20px",
    backgroundColor: "#7f8c8d",
    marginTop:"10px",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
