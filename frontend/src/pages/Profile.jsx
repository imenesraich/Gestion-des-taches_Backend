import React, { useEffect, useState, useContext } from "react";
import { authContext } from "./context_provider";
import SideBar from "../componenents/SideBar";
import axios from "axios";
import {
  Box, Card, Avatar, Button, TextField, Input, Typography, Grid, Divider
} from "@mui/material";
import { CameraAlt, Delete } from "@mui/icons-material";
import TopBar from "../componenents/topBar";

export default function Profile() {
  const [showModal, setShowModal] = useState(false);
  const [profile, setProfile] = useState({
    id: "",
    username: "",
    first_name: "",
    last_name: "",
    email: ""
  });
  const [passwords, setPasswords] = useState({
    current_password: "",
    new_password: ""
  });
  const { authToken } = useContext(authContext);




  useEffect(() => {
    axios.get("http://127.0.0.1:9982/api/users/me/", {
      headers: { Authorization: `Token ${authToken}` },
    })
      .then((response) => {
        setProfile(prev => ({ ...prev, ...response.data }));
      })
      .catch((error) => {
        console.error("Error fetching profile:", error);
        alert("❌ Erreur lors de la récupération du profil");
      });
  }, [authToken]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handlePasswordSubmit = () => {
    console.log("Submitting passwords:", passwords);
    // Replace with your password change endpoint if available
    axios.post("http://127.0.0.1:9982/api/passwordChange/", passwords, {
      headers: { Authorization: `Token ${authToken}` },
    })
      .then(() => alert("✅ Mot de passe changé avec succès"))
      .catch((error) => {
        if (error.response && error.response.data) {
          console.error("Backend error:", error.response.data);
          alert(JSON.stringify(error.response.data));
        } else {
          console.error("Error changing password:", error);
          alert("❌ Erreur lors du changement du mot de passe");
        }
      });
  };
  const [profile_picture, setImage] = useState(null);
  const [preview, setPreview] = useState(null);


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
          setPreview(res.data.profile_picture);
        }
      })
      .catch((err) => {
        console.error("Error fetching profile:", err);
      });
  }, [authToken]);
  const handelImageChange = (e) => {
    console.log("Selected file:");
    const file = e.target.files[0];
    console.log("Selected file:", file);
    setImage(file);
    setPreview(URL.createObjectURL(file)); // preview
  };
  const handelUpload = () => {
    if (!profile_picture) {
      alert(" Please select an image first.");
      return;
    }
    const formData = new FormData();
    formData.append("profile_picture", profile_picture);
    console.log("Uploading image with formData:", profile_picture);
    axios.post("http://127.0.0.1:9982/api/profiles/upload_avatar/",
      formData,
      { headers: { "Content-Type": "multipart/form-data", Authorization: `Token ${authToken}` }, })
      .then(() => alert("Profile image updated!"))
      .catch((error) => {
        if (error.response && error.response.data) {
          console.error("Backend error:", error.response.data);
          alert(JSON.stringify(error.response.data));
        } else {
          console.error("Error changing password:", error);
          alert("❌ Erreur lors du changement du mot de passe");
        }
      });

  }
  const handleSave = () => {
    axios.put(`http://127.0.0.1:9982/api/users/${profile.id}/`, profile, {
      headers: { Authorization: `Token ${authToken}` },
    })
      .then(() => alert("✅ Profil mis à jour avec succès"))
      .catch((error) => {
        console.error("Error updating profile:", error);
        alert("Erreur lors de la mise à jour du profil");
      });
  };
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          flexShrink: 0,
          minHeight: "100vh",
        }}
      >
        <SideBar />
      </div>

      {/* Main content */}

      <div style={{ flex: 1, padding: "1rem", backgroundColor: "#f7f8fa" }}>
        <h2 style={{ margin: "0px", }}>Profile</h2>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            minHeight: "100vh",
          }}
        >
          <Card sx={{ maxWidth: 500, width: "100%", p: 4, boxShadow: 3 }}>
            {/* Avatar + Top Buttons */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Avatar src={preview} sx={{ width: 100, height: 100, mb: 2 }} />
              <input
                accept="image/*"
                style={{ display: "none" }}
                id="profile-image-upload"
                type="file"
                onChange={handelImageChange}
              />
              <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ flex: 1 }}
                  onClick={() =>
                    document.getElementById("profile-image-upload").click()
                  }
                >
                  Choose Image
                </Button>
                <Button
                  onClick={handelUpload}
                  variant="contained"
                  color="success"
                  disabled={!profile_picture}
                  sx={{ flex: 1 }}
                >
                  Save Avatar
                </Button>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Profile fields */}
            <Grid
              container
              spacing={2}
              sx={{ flex: 1, display: "flex", justifyContent: "center" }}
            >
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Username"
                  name="username"
                  value={profile.username}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="First Name"
                  name="first_name"
                  value={profile.first_name}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Last Name"
                  name="last_name"
                  value={profile.last_name}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>

              {/* Password change section */}
              {showModal && (
                <>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Current Password"
                      name="current_password"
                      type="password"
                      value={passwords.current_password}
                      onChange={handlePasswordChange}
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="New Password"
                      name="new_password"
                      type="password"
                      value={passwords.new_password}
                      onChange={handlePasswordChange}
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      onClick={handlePasswordSubmit}
                      variant="contained"
                      color="primary"
                      sx={{ width: "100%", mt: 2 }}
                    >
                      Submit Password Change
                    </Button>
                  </Grid>
                </>
              )}
            </Grid>

            {/* Action buttons */}
            <Button
              onClick={() => setShowModal(!showModal)}
              variant="outlined"
              color="primary"
              sx={{
                width: "100%", mt: 2,
                "&:hover": {
                  backgroundColor: "transparent", 
                  borderColor: "inherit",         
                },
              }}

            >
              Change Password
            </Button>
            <Button
              onClick={handleSave}
              variant="contained"
              color="primary"
              sx={{  mt: 2, width: "100%" }}
            >
              Save Changes
            </Button>
          </Card>
        </Box>
      </div>
    </div>
  );
}