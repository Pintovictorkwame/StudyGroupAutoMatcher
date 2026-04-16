import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './index.css';
import Landing from './pages/landing';
import SignIn from './pages/signIn';
import SignUp from './pages/signUp';
import Dashboard from './pages/dashboard';
import PartnerDetail from './pages/partnerDetail';
import MyGroups from './pages/myGroups';
import MySchedule from './pages/mySchedule';
import Profile from './pages/Profile';
import AddCourses from './pages/AddCourses';
import AddSchedule from './pages/AddSchedule';
import CreateGroup from './pages/CreateGroup';
import ThemeToggle from './components/common/ThemeToggle';
import Loading from './components/common/Loading';
import { AuthProvider } from './context/AuthContext';
import Notification from './components/common/Notification';
import ProtectedRoute from './components/common/ProtectedRoute';
import ComingSoon from './pages/ComingSoon';
import { NotificationProvider, useNotification } from './context/NotificationContext';

function AppRoutes() {
  const { notification, clearNotification } = useNotification();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <Loading text="Welcome to StudyGroup AI" />;
  }

  return (
    <div className="app page-enter">
      <Notification 
        type={notification.type} 
        message={notification.message} 
        onClose={clearNotification}
      />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/partner/:id" element={
          <ProtectedRoute>
            <PartnerDetail />
          </ProtectedRoute>
        } />
        <Route path="/groups" element={
          <ProtectedRoute>
            <MyGroups />
          </ProtectedRoute>
        } />
        <Route path="/schedule" element={
          <ProtectedRoute>
            <MySchedule />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/add-courses" element={
          <ProtectedRoute>
            <AddCourses />
          </ProtectedRoute>
        } />
        <Route path="/add-schedule" element={
          <ProtectedRoute>
            <AddSchedule />
          </ProtectedRoute>
        } />
        <Route path="/create-group" element={
          <ProtectedRoute>
            <CreateGroup />
          </ProtectedRoute>
        } />
        <Route path="/settings" element={<ComingSoon />} />
        <Route path="/privacy" element={<ComingSoon />} />
        <Route path="/safety" element={<ComingSoon />} />
        <Route path="/feedback" element={<ComingSoon />} />
        <Route path="/about" element={<ComingSoon />} />
        <Route path="/careers" element={<ComingSoon />} />
        <Route path="/blog" element={<ComingSoon />} />
        <Route path="/terms" element={<ComingSoon />} />
        <Route path="/security" element={<ComingSoon />} />
      </Routes>
      <ThemeToggle />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NotificationProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </NotificationProvider>
    </BrowserRouter>
  );
}

export default App;