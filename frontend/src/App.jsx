import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute, RegisterRoute } from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import { MessagesPollProvider } from "./context/MessagesPollContext";
import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const SignUp = lazy(() => import("./pages/SignUp"));
const Messages = lazy(() => import("./pages/Messages"));
const Profile = lazy(() => import("./pages/Profile"));
const Users = lazy(() => import("./pages/Users"));
const Landing = lazy(() => import("./pages/Landing"));
const ScannedQR = lazy(() => import("./pages/ScannedQR"));

function App() {
  return (
    <Suspense fallback={<main className="page-shell"><p className="state-message">Loading...</p></main>}>
      <Routes>
        {/* Public auth pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Registration */}
        <Route
          path="/register"
          element={
            <RegisterRoute>
              <Register />
            </RegisterRoute>
          }
        />

        {/* Authenticated dashboard pages */}
        <Route
          element={
            <ProtectedRoute>
              <MessagesPollProvider>
                <DashboardLayout />
              </MessagesPollProvider>
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/users" element={<Users />} />
        </Route>

        {/* Scanned QR page */}
        <Route path="/qr/:token" element={<ScannedQR />} />

        {/* Unknown route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
