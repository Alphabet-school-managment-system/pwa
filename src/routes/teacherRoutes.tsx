import React from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute, { userRole } from "./ProtectedRoute";

import { Index as Layout } from "@/pages/Layout";

const routesName = {
  DASHBOARD: "dashboard",
  ASSESSMENT: "assessment",
  ATTENDANCE: "attendance",
  GRADESHEET: "gradesheet",
  TIMETABLE: "timetable",
  PROFILE: "profile",
};

const TeacherRoutes: React.FC = () => (
  <Layout>
    <Routes>
      <Route
        path={""}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>dashboard</span>}
          />
        }
      />
      <Route
        path={routesName.DASHBOARD}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>dashboard</span>}
          />
        }
      />
      <Route
        path={routesName.ASSESSMENT}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>assessment</span>}
          />
        }
      />
      <Route
        path={routesName.ATTENDANCE}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>attendance</span>}
          />
        }
      />
      <Route
        path={routesName.GRADESHEET}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>Grade Sheet</span>}
          />
        }
      />
      <Route
        path={routesName.TIMETABLE}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>Time table</span>}
          />
        }
      />
      <Route
        path={routesName.PROFILE}
        element={
          <ProtectedRoute
            extraProps={{ role: userRole.TEACHER }}
            element={() => <span>Profile</span>}
          />
        }
      />
    </Routes>
  </Layout>
);

export default TeacherRoutes;
