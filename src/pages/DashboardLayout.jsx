import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => (
  <div style={{ padding: "20px", border: "1px solid gray" }}>
    <h2>Dashboard</h2>
    <nav style={{ display: "flex", gap: "15px" }}>
      <NavLink to="/dashboard" end>Home</NavLink>
      <NavLink to="/dashboard/settings">Cài đặt</NavLink>
      <NavLink to="/dashboard/reports">Báo cáo</NavLink>
    </nav>
    <hr />
    <Outlet />
  </div>
);

export default DashboardLayout;
