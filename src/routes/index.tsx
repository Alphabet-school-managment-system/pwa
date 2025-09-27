import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import TeacherRoutes from "./teacherRoutes";
import ProtectedRoute, { userRole } from "./ProtectedRoute";

const AppRoutes: React.FC = () => (
  <Router>
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute
            element={() => <span>home</span>}
            extraProps={{
              role: userRole.TEACHER,
            }}
          />
        }
      />
      <Route
        path="/login"
        element={
          <ProtectedRoute
            element={() => <span>login</span>}
            extraProps={{
              role: userRole.TEACHER,
            }}
          />
        }
      />
      <Route path="/teacher/*" element={<TeacherRoutes />} />
    </Routes>
  </Router>
);

export default AppRoutes;
