import React from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { userRole } from "./ProtectedRoute";

import { Index as Layout } from "@/pages/Layout";

const TeacherRoutes: React.FC = () => (
  <Layout>
    <Routes>
      <Route
        path={"/"}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>dashboard</span>}
          />
        }
      />
    </Routes>
  </Layout>
);

export default TeacherRoutes;
