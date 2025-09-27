import React from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { userRole } from "./ProtectedRoute";

import { Index as Layout } from "@/pages/Layout";

const routesName = {
  DASHBOARD: "dashboard",
  GRADESHEET: "gradesheet",
  TIMETABLE: "timetable",
  PROFILE: "profile",
  BOOKLOAN: "bookloan",
};

const StudentRoutes: React.FC = () => (
  <Layout>
    <Routes>
      <Route
        path={""}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.STUDENT }}
            element={() => <span>dashboard</span>}
          />
        }
      />
      <Route
        path={routesName.DASHBOARD}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.STUDENT }}
            element={() => <span>dashboard</span>}
          />
        }
      />
      <Route
        path={routesName.GRADESHEET}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.STUDENT }}
            element={() => <span>Grade Sheet</span>}
          />
        }
      />
      <Route
        path={routesName.TIMETABLE}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.STUDENT }}
            element={() => <span>Time table</span>}
          />
        }
      />
      <Route
        path={routesName.PROFILE}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.STUDENT }}
            element={() => <span>Profile</span>}
          />
        }
      />
      <Route
        path={routesName.BOOKLOAN}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.STUDENT }}
            element={() => <span>Borrowed books</span>}
          />
        }
      />
    </Routes>
  </Layout>
);

export default StudentRoutes;
