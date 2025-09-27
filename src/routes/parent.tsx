import React from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { userRole } from "./ProtectedRoute";
import { Index as Layout } from "@/pages/Layout";

const parentRoutes = [
  { path: "", component: <span>Dashboard</span> },
  { path: "dashboard", component: <span>Dashboard</span> },
  {
    path: "student/:id/detail",
    component: <span>Student detail</span>,
  },
  { path: "fees", component: <span>Fees</span> },
  { path: "profile", component: <span>Profile</span> },
];

const ParentRoutes: React.FC = () => (
  <Layout>
    <Routes>
      {parentRoutes.map(({ path, component }) => (
        <Route
          key={path}
          path={path}
          element={
            <ProtectedRoute
              extraProps={{ role: userRole.PARENT }}
              element={() => component}
            />
          }
        />
      ))}
    </Routes>
  </Layout>
);

export default ParentRoutes;
