import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import Login from "./pages/AuthPages/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Createblog from "./pages/Blog/Createblog";
import Createcategory from "./pages/Blog/Createcategory";
import Enquiries from "./pages/Enquiries/Enquiries";
import PageSeo from "./pages/PageSeo/PageSeo";
import Testimonials from "./pages/Testimonials/Testimonials";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Admin Login */}
          <Route path="/login" element={<Login />} />

          {/* Protected Admin Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="blog/add" element={<Createblog mode="add" />} />
            <Route path="blog/edit/:id" element={<Createblog mode="edit" />} />
            <Route path="blog/manage" element={<Createblog mode="manage" />} />
            <Route path="create-blog" element={<Createblog mode="manage" />} />
            <Route path="create-category" element={<Createcategory />} />
            <Route path="page-seo" element={<PageSeo mode="manage" />} />
            <Route path="page-seo/add" element={<PageSeo mode="add" />} />
            <Route path="page-seo/manage" element={<PageSeo mode="manage" />} />
            <Route
              path="testimonials"
              element={<Testimonials mode="manage" />}
            />
            <Route
              path="testimonials/add"
              element={<Testimonials mode="add" />}
            />
            <Route
              path="testimonials/edit/:id"
              element={<Testimonials mode="edit" />}
            />
            <Route
              path="testimonials/manage"
              element={<Testimonials mode="manage" />}
            />
            <Route path="enquiries" element={<Enquiries />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
