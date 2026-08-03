import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import AdminLayout from './components/layout/AdminLayout';
import WorkerLayout from './components/layout/WorkerLayout';
import Dashboard from './pages/admin/Dashboard';
import Workers from './pages/admin/Workers';
import Branches from './pages/admin/Branches';
import CooksSchedule from './pages/admin/CooksSchedule';
import GirlsSchedule from './pages/admin/GirlsSchedule';
import Reports from './pages/admin/Reports';
import Alerts from './pages/admin/Alerts';
import Requests from './pages/admin/Requests';
import Messages from './pages/admin/Messages';
import ActivityLog from './pages/admin/ActivityLog';
import Settings from './pages/admin/Settings';
import WorkerDashboard from './pages/worker/WorkerDashboard';
import Schedule from './pages/worker/Schedule';
import WorkTime from './pages/worker/WorkTime';
import Salary from './pages/worker/Salary';
import History from './pages/worker/History';
import ShiftSwap from './pages/worker/ShiftSwap';
import WorkerRequests from './pages/worker/WorkerRequests';
import Notifications from './pages/worker/Notifications';
import Profile from './pages/worker/Profile';

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function RoleRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'super_admin' || user.role === 'local_manager') return <Navigate to="/admin" replace />;
  return <Navigate to="/worker" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<RoleRedirect />} />

        {/* Admin routes */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['super_admin', 'local_manager']}>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="workers" element={<Workers />} />
          <Route path="branches" element={<Branches />} />
          <Route path="cooks-schedule" element={<CooksSchedule />} />
          <Route path="girls-schedule" element={<GirlsSchedule />} />
          <Route path="reports" element={<Reports />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="requests" element={<Requests />} />
          <Route path="messages" element={<Messages />} />
          <Route path="activity" element={<ActivityLog />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Worker routes */}
        <Route path="/worker" element={
          <ProtectedRoute allowedRoles={['cook', 'girl_worker', 'driver']}>
            <WorkerLayout />
          </ProtectedRoute>
        }>
          <Route index element={<WorkerDashboard />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="time" element={<WorkTime />} />
          <Route path="salary" element={<Salary />} />
          <Route path="history" element={<History />} />
          <Route path="swap" element={<ShiftSwap />} />
          <Route path="requests" element={<WorkerRequests />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
