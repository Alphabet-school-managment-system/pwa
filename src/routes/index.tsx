import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import TeacherRoutes from "./teacher";
import ProtectedRoute from "./ProtectedRoute";
import StudentRoutes from "./student";
import ParentRoutes from "./parent";

const AppRoutes: React.FC = () => (
  <Router>
    <Routes>
      <Route
        path="/login"
        element={<ProtectedRoute element={() => <span>login</span>} />}
      />
      <Route
        path="/forget-password"
        element={
          <ProtectedRoute element={() => <span>Forget password</span>} />
        }
      />
      <Route path="/teacher/*" element={<TeacherRoutes />} />
      <Route path="/student/*" element={<StudentRoutes />} />
      <Route path="/parent/*" element={<ParentRoutes />} />
    </Routes>
  </Router>
);

export default AppRoutes;
