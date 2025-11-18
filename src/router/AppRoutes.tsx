import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from '../components/common/ProtectedRoute';

// Public pages
import Home from '../pages/public/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// User pages
import UserDashboard from '../pages/user/Dashboard';
import UserProducts from '../pages/user/Products';
import UserProductDetail from '../pages/user/ProductDetail';
import UserOrders from '../pages/user/Orders';
import UserProfile from '../pages/user/Profile';

// Admin pages
import AdminDashboard from '../pages/admin/Dashboard';
import AdminProducts from '../pages/admin/Products';
import AdminOrders from '../pages/admin/Orders';
import AdminCompany from '../pages/admin/Company';
import AdminTeam from '../pages/admin/Team';
import AdminChatbot from '../pages/admin/Chatbot';
import AdminSiteConfig from '../pages/admin/SiteConfig';

// Common pages
import Unauthorized from '../pages/public/Unauthorized';
import NotFound from '../pages/public/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicRoute><Home /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      {/* User Routes */}
      <Route path="/user" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
      <Route path="/user/products" element={<ProtectedRoute><UserProducts /></ProtectedRoute>} />
      <Route path="/user/products/:id" element={<ProtectedRoute><UserProductDetail /></ProtectedRoute>} />
      <Route path="/user/orders" element={<ProtectedRoute><UserOrders /></ProtectedRoute>} />
      <Route path="/user/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/products" element={<ProtectedRoute requiredRole="admin"><AdminProducts /></ProtectedRoute>} />
      <Route path="/admin/orders" element={<ProtectedRoute requiredRole="admin"><AdminOrders /></ProtectedRoute>} />
      <Route path="/admin/company" element={<ProtectedRoute requiredRole="admin"><AdminCompany /></ProtectedRoute>} />
      <Route path="/admin/team" element={<ProtectedRoute requiredRole="admin"><AdminTeam /></ProtectedRoute>} />
      <Route path="/admin/chatbot" element={<ProtectedRoute requiredRole="admin"><AdminChatbot /></ProtectedRoute>} />
      <Route path="/admin/site" element={<ProtectedRoute requiredRole="admin"><AdminSiteConfig /></ProtectedRoute>} />
      
      {/* Catch all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;