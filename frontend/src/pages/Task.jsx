import React from 'react'
import Table from '../componenents/Table'
import SideBar from '../componenents/SideBar'
import TopBar from '../componenents/topBar';


function Task() {

  return (
    <div style={{ display: "flex", height: "100vh", backgroundColor: "#F8F9FF", }}>
      {/* Sidebar on the left */}
      <SideBar />

      {/* Main content (table) on the right */}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0, // important to allow table to shrink
        }}
      >
        <div style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          paddingLeft: "1rem",
          paddingRight: "1rem",

        }}>
          <TopBar />
        </div>
        <div style={{ flex: 1, justifyContent: "center", overflow: "auto" }}>
          <Table />
        </div>
      </div>
    </div>
  );
}

export default Task