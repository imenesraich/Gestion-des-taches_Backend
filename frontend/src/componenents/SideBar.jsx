import React, { useState, useEffect } from "react";
import "../App.css";
import { SideBarData } from "./SideBarData";
import "./SideBar.css";
import { useNavigate } from "react-router-dom";
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';
import Deconnection from "../pages/Deconnextion";
import { Collapse, Grid, IconButton } from '@mui/material'; 
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

function SideBar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 950) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize(); // initial check
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleItemClick = (val) => {
    if (val.title === "Se deconnecter") {
      setShowLogoutModal(true);
    } else {
      navigate(val.Link);
    }
  };

  const handleCollapse = () => {
    setCollapsed((prev) => !prev);
    console.log(collapsed);
  }
  return (
    <div className={`sidebar${collapsed ? " collapsed" : ""}`}>
      <div className="sidebar-header">
        <span className="sidebar-logo">
          <img src="/src/assets/Tik Task Logo _ Task Management Logo _ designed by Sinchan G.png" alt="Logo" />
        </span>
        <button className="collapse-btn" onClick={handleCollapse}>
          {collapsed ? <AiOutlineRight /> : <AiOutlineLeft />}
        </button>
      </div>
      <p className="tools-header">Outils</p>
      <ul className="list">
        {SideBarData.map((val, key) => {
          return (
            <li

              key={key}
              onClick={() => handleItemClick(val)}
              className="row"
            //  {`row ${window.location.pathname === val.Link ? "active" : ""}`}
            >
              <div id="icon">{val.Icon}</div>
              <div id="title" style={{ display: collapsed ? "none" : "grid" }}>{val.title}</div>
            </li>
          );
        })}
      </ul>
      {showLogoutModal && (
        <Deconnection setShowLogoutModal={setShowLogoutModal} />
      )}
    </div>
  );
}

export default SideBar;
