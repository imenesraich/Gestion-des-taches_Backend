import React, { useEffect, useState, useContext } from 'react'
import { Box } from '@mui/material'
import { Avatar } from '@mui/material'
import { IoSettingsOutline } from "react-icons/io5";
import { Button } from '@mui/material'
import { Grid } from '@mui/material'
import { IconButton } from '@mui/material'
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import Deconnection from "../pages/Deconnextion";
import axios from 'axios';
import { authContext } from '../pages/context_provider';
// import { Token } from '@mui/icons-material';

function TopBar() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const handleItemClick = () => {
    setShowLogoutModal(true);
  };
  const handleProfileClick = () => {
    navigate("/profil");
  }
  const { authToken } = useContext(authContext);
  const [profile_picture, setProfilePic] = useState(null);
  useEffect(() => {
    axios.get("http://127.0.0.1:9982/api/profiles/me/", {
      headers: {
        Authorization: `Token ${authToken}`,
      },
    }
    )
      .then((res) => {
        console.log("📌 Profile data:", res.data.profile_picture);
        if (res.data.profile_picture) {
          setProfilePic(res.data.profile_picture);
          console.log("📌 Profile picture ", profile_picture);
        }
      })
      .catch((err) => {
        console.error("Error fetching profile:", err);
      });
  }, [authToken]);
  return (

    <Grid
      container
      direction="row"
      alignItems="center"
      justifyContent="space-between" // pushes left and right apart
      sx={{ width: "100%" }}
    >
      {/* Left Side */}
      <Grid item>
        <h2>My Tasks</h2>
      </Grid>

      {/* Right Side */}
      <Grid item>
        <Grid container alignItems="center" spacing={1}>
          <Grid item>
            <IconButton size='smamediumll' onClick={handleItemClick}>
              <FiLogOut />
            </IconButton>
          </Grid>
          {/* <Grid item>
            <IconButton size='medium'>
              <IoSettingsOutline />
            </IconButton>
          </Grid> */}
          <Grid item>
            <Box
              onClick={handleProfileClick}
              sx={{ cursor: "pointer", display: "inline-flex" }}
            >
              <Avatar src={profile_picture} alt="Profile Picture" />
            </Box>
          </Grid>

        </Grid>
      </Grid>

      {/* Logout Modal */}
      {showLogoutModal && (
        <Deconnection setShowLogoutModal={setShowLogoutModal} />
      )}
    </Grid>


  )
}

export default TopBar