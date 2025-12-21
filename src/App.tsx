import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import DevProtectedRoute from "./utils/devprotectedroute";

//Pages
import Login from "./Pages/login";
import Signup from "./Pages/signup";
import MainLayout from "./Layouts/MainLayout";
import HomePage from "./Pages/HomePage";
import Statistics from "./Pages/ReportsPage";
import Inventory from "./Pages/InventoryPage";
import SupplierPage from "./Pages/Supplier&buyersPage";
import SettingsPage from "./Pages/SettingsPage";
import Reports from "./Pages/ReportsPage";
import Alerts from "./Pages/AlertsPage";
import UsersAndRoles from "./Pages/users&rolesPage";
import Audit from "./Pages/auditPage";
import ProtectedRoute from "./utils/protectedroute";
import DevLogin from "./Pages/devlogin";
import DevSignup from "./Pages/devsignup";
import DevDashboard from "./Pages/devdashboard";

function App() {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Navigate to='/dashboard' replace/>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="statistics" element={<Statistics />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="reports" element={<Reports />} />
              <Route path="supplier&buyers" element={<SupplierPage />} />
              <Route path="alerts" element={<Alerts />} />
              <Route path="users" element={<UsersAndRoles />} />
              <Route path="audits" element={<Audit />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
          </Route>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="devlogin" element={<DevLogin />} />
          <Route path="devsignup" element={<DevSignup />} />
          <Route element={<DevProtectedRoute/>}>
            <Route path="devprofile" element={<DevDashboard />} />
          </Route>
      </Routes>
    </Router>
  );
}

export default App;
