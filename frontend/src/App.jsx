import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import EmployerDashboard from './pages/EmployerDashboard';
import PostJob from './pages/PostJob';
import JobApplications from './pages/JobApplications';
import AdminDashboard from './pages/AdminDashboard';
import Bookmarks from './pages/Bookmarks';
import WorkerDashboard from './pages/WorkerDashboard';



import WorkerProfile from './pages/WorkerProfile';
import FarmingDashboard from './pages/FarmingDashboard';
import JobDetails from './pages/JobDetails';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Semi-Protected Route */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/job-details/:id" 
            element={
              <ProtectedRoute>
                <JobDetails />
              </ProtectedRoute>
            } 
          />

          {/* Role-Protected Routes */}
          <Route 
            path="/employer-dashboard" 
            element={
              <ProtectedRoute allowedRoles={['employer']}>
                <EmployerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/post-job" 
            element={
              <ProtectedRoute allowedRoles={['employer']}>
                <PostJob />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/edit-job/:id" 
            element={
              <ProtectedRoute allowedRoles={['employer']}>
                <PostJob />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/job-applications/:id" 
            element={
              <ProtectedRoute allowedRoles={['employer']}>
                <JobApplications />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin-dashboard" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/worker-dashboard" 
            element={
              <ProtectedRoute allowedRoles={['worker']}>
                <WorkerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/farming-dashboard" 
            element={
              <ProtectedRoute allowedRoles={['worker']}>
                <FarmingDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/worker-profile" 
            element={
              <ProtectedRoute allowedRoles={['worker']}>
                <WorkerProfile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/bookmarks" 
            element={
              <ProtectedRoute allowedRoles={['worker']}>
                <Bookmarks />
              </ProtectedRoute>
            } 
          />
        </Routes>

      </Router>
    </AuthProvider>
  );
};




export default App;

