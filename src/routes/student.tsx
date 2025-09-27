import React from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { userRole } from "./ProtectedRoute";
import { Index as Layout } from "@/pages/Layout";

const studentRoutes = [
  { path: "", component: <span>Dashboard</span> },
  { path: "dashboard", component: <span>Dashboard</span> },
  { path: "gradesheet", component: <span>Grade Sheet</span> },
  { path: "timetable", component: <span>Time Table</span> },
  { path: "profile", component: <span>Profile</span> },
  { path: "bookloan", component: <span>Borrowed Books</span> },
];

const StudentRoutes: React.FC = () => (
  <Layout>
    <Routes>
      {studentRoutes.map(({ path, component }) => (
        <Route
          key={path}
          path={path}
          element={
            <ProtectedRoute
              extraProps={{ role: userRole.STUDENT }}
              element={() => component}
            />
          }
        />
      ))}
    </Routes>
  </Layout>
);

export default StudentRoutes;
