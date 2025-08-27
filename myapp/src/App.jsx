import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AuthPage from "./components/AuthPage";
import RoleSelection from "./components/RoleSelection";
import PropertyOwnerDashboard from "./components/PropertyOwnerDashboard";
import FranchiseDashboard from "./components/FranchiseDashboard";
import CapitalCenteredEntrepreneurDashboard from "./components/CapitalCenteredEntrepreneurDashboard";
import BusinessCenteredEntrepreneurDashboard from "./components/BusinessCenteredEntrepreneurDashboard";
import PropertyListing from "./components/PropertyListing";
import Header from "./components/Header";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

function mapBackendRoleToUi(user) {
  if (!user) return { role: null, type: null };
  const r = user.role;
  if (r === "PROPERTY_OWNER") return { role: "property-owner", type: null };
  if (r === "FRANCHISE_SEEKER") return { role: "franchise", type: null };
  if (r === "ENTREPRENEUR") return { role: "entrepreneur", type: user.entrepreneurType || null };
  return { role: null, type: null };
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [entrepreneurType, setEntrepreneurType] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("auth failed");
        const data = await res.json();
        setIsAuthenticated(true);
        setCurrentUser(data.user);
        const map = mapBackendRoleToUi(data.user);
        setUserRole(map.role);
        setEntrepreneurType(map.type);
      } catch (_) {
        localStorage.removeItem("token");
      }
    })();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUserRole(null);
    setEntrepreneurType(null);
    setCurrentUser(null);
  };

  const handleLogoClick = () => {
    // If authenticated and has a role, go to dashboard, otherwise stay on current page
    if (isAuthenticated && userRole) {
      // Already on dashboard, no need to navigate
    } else if (isAuthenticated && !userRole) {
      // On role selection, stay there
    } else {
      // On auth page, stay there
    }
  };

  const goToRoleSelection = () => {
    setUserRole(null);
    setEntrepreneurType(null);
  };

  let DashboardComponent;
  if (userRole === "property-owner") DashboardComponent = <PropertyOwnerDashboard />;
  else if (userRole === "franchise") DashboardComponent = <FranchiseDashboard />;
  else if (userRole === "entrepreneur" && entrepreneurType === "capital") DashboardComponent = <CapitalCenteredEntrepreneurDashboard />;
  else if (userRole === "entrepreneur" && entrepreneurType === "business") DashboardComponent = <BusinessCenteredEntrepreneurDashboard />;
  else DashboardComponent = <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header
        onLogout={handleLogout}
        showLogout={isAuthenticated}
        onLogoClick={handleLogoClick}
        onGoToRoleSelection={goToRoleSelection}
        userEmail={currentUser?.email}
        userName={currentUser?.name}
      />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {!isAuthenticated ? (
          <AuthPage onAuthSuccess={(token, user) => {
            if (token) localStorage.setItem("token", token);
            setIsAuthenticated(true);
            setCurrentUser(user);
            const map = mapBackendRoleToUi(user);
            setUserRole(map.role);
            setEntrepreneurType(map.type);
          }} />
        ) : !userRole ? (
          <RoleSelection
            onSelect={(role, type) => {
              console.log("Role selected:", role, type);
              setUserRole(role);
              if (role === 'entrepreneur') setEntrepreneurType(type);
            }}
          />
        ) : (
          <Routes>
            <Route path="/" element={DashboardComponent} />
            <Route path="/properties" element={<PropertyListing />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        )}
      </main>
    </div>
  );
}
