import React from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { userRole } from "./ProtectedRoute";
import { Index as Layout } from "@/pages/Layout";

const teacherRoutes = [
  { path: "", component: <span>Dashboard</span> },
  { path: "dashboard", component: <span>Dashboard</span> },
  { path: "assessment", component: <span>Assessment</span> },
  { path: "attendance", component: <span>Attendance</span> },
  { path: "gradesheet", component: <span>Grade Sheet</span> },
  { path: "timetable", component: <span>Time Table</span> },
  { path: "profile", component: <span>Profile</span> },
];

const TeacherRoutes: React.FC = () => (
  <Layout>
    <Routes>
      {teacherRoutes.map(({ path, component }) => (
        <Route
          key={path}
          path={path}
          element={
            <ProtectedRoute
              extraProps={{ role: userRole.TEACHER }}
              element={() => component}
            />
          }
        />
      ))}
    </Routes>
  </Layout>
);

export default TeacherRoutes;
